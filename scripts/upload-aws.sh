#!/usr/bin/env bash
# Uploads a built site to S3 and clears the CloudFront cache.
#   scripts/upload-aws.sh <folder> <bucket> <distribution id>
# Used by .github/workflows/aws.yml, and by hand for previews.
set -euo pipefail

if [ $# -ne 3 ]; then
  sed -n '2,4p' "$0"
  exit 2
fi
folder=${1%/} bucket=$2 distribution=$3
if [ ! -f "$folder/index.html" ] || [ ! -d "$folder/_astro" ]; then
  echo "$folder is not a built site. Run pnpm build first." >&2
  exit 1
fi

short="public, max-age=300, must-revalidate"
# Files with a hash in their name first, so no page ever points at a missing one.
aws s3 cp "$folder/_astro" "s3://$bucket/_astro" --recursive --only-show-errors \
  --cache-control "public, max-age=31536000, immutable"
aws s3 sync "$folder" "s3://$bucket" --only-show-errors --cache-control "$short" \
  --exclude "_astro/*" --exclude "*.md" --exclude "*.txt"
aws s3 cp "$folder" "s3://$bucket" --recursive --only-show-errors --cache-control "$short" \
  --exclude "*" --include "*.md" --content-type "text/markdown; charset=utf-8"
aws s3 cp "$folder" "s3://$bucket" --recursive --only-show-errors --cache-control "$short" \
  --exclude "*" --include "*.txt" --content-type "text/plain; charset=utf-8"
# Removed pages go last. Old hashed files stay for readers with an open page.
aws s3 sync "$folder" "s3://$bucket" --only-show-errors --delete --size-only --exclude "_astro/*"

id=$(aws cloudfront create-invalidation --distribution-id "$distribution" --paths "/*" --query Invalidation.Id --output text)
aws cloudfront wait invalidation-completed --distribution-id "$distribution" --id "$id"
echo "Uploaded $folder to $bucket."
