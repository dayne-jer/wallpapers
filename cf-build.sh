#!/bin/bash
# Copies the site (not the repo files) into dist for Cloudflare.
set -e
rm -rf dist; mkdir -p dist/wallpapers
find . -maxdepth 1 -type f ! -name '.*' ! -name 'wrangler.jsonc' ! -name 'cf-build.sh' ! -name 'cf-worker.js' ! -name 'cf-sizes.json' ! -name 'README.md' ! -name 'package*.json' -exec cp -l {} dist/wallpapers/ \;
find dist/wallpapers -name '*.mp4' -printf '"%f":%s\n' | sort | paste -sd, | sed 's/^/{/;s/$/}/' > cf-sizes.json
# every page gets the small helper that lets iPhones play the videos (cf-vid.js)
for f in dist/wallpapers/*.html; do
  awk '!d && /<head>/ {sub(/<head>/,"<head><script src=\"/wallpapers/cf-vid.js\"></script>"); d=1} {print}' "$f" > "$f.new"
  grep -q 'cf-vid.js' "$f.new" || { echo "No <head> in $f"; exit 1; }
  mv "$f.new" "$f"
done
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
