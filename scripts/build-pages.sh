#!/usr/bin/env bash
# Builds a static export of the site for GitHub Pages into ./out
# Usage: REPO=sahaj OWNER=<github-user> bash scripts/build-pages.sh
# The /api/contact route cannot run on static hosting, so it is set aside
# during the export; the contact form then honestly reports "not connected".
set -euo pipefail
cd "$(dirname "$0")/.."
REPO="${REPO:-sahaj}"
OWNER="${OWNER:-aarushagrawal267-maker}"
STASH="$(mktemp -d)"
# Metadata routes need an explicit static flag for `output: export`; that flag
# is not allowed alongside cacheComponents (used by the normal server build),
# so it is appended only for this build and the originals are restored after.
META_ROUTES=(app/manifest.ts app/robots.ts app/sitemap.ts app/opengraph-image.tsx app/twitter-image.tsx)
restore() {
  [ -d "$STASH/api" ] && mv "$STASH/api" app/api
  for f in "${META_ROUTES[@]}"; do [ -f "$STASH/$(basename "$f")" ] && cp "$STASH/$(basename "$f")" "$f"; done
  rm -rf "$STASH"
}
trap restore EXIT
mv app/api "$STASH/api"
for f in "${META_ROUTES[@]}"; do
  cp "$f" "$STASH/$(basename "$f")"
  printf '\nexport const dynamic = "force-static";\n' >> "$f"
done
GITHUB_PAGES=true \
NEXT_PUBLIC_BASE_PATH="/$REPO" \
NEXT_PUBLIC_SITE_URL="https://$OWNER.github.io/$REPO" \
  npx next build
touch out/.nojekyll
echo "Static site ready in ./out (serve under /$REPO/)"
