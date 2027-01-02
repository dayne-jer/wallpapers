#!/bin/bash
# Copies the site (not the repo files) into dist for Cloudflare.
set -e
rm -rf dist; mkdir -p dist/wallpapers
find . -maxdepth 1 -type f ! -name '.*' ! -name 'wrangler.jsonc' ! -name 'cf-build.sh' ! -name 'README.md' ! -name 'package*.json' -exec cp -l {} dist/wallpapers/ \;
big=$(find dist -type f -size +26214400c); [ -z "$big" ] || { echo "Over 25 MB: $big"; exit 1; }
cat > dist/_redirects <<'R'
/ /wallpapers/ 302
/index.html /wallpapers/ 302
/wallpapers /wallpapers/ 301
/wallpapers/ /wallpapers/index.html 200
R
cat > dist/_headers <<'H'
/wallpapers/*.mp4
  Cache-Control: public, max-age=86400
/wallpapers/*.webp
  Cache-Control: public, max-age=86400
/wallpapers/*.jpg
  Cache-Control: public, max-age=86400
H
echo "files: $(find dist -type f | wc -l), size: $(du -sh dist | cut -f1)"
