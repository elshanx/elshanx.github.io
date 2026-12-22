#!/bin/sh
set -eu

remote=${PAGES_REMOTE:-https://github.com/elshanx/elshanx.github.io.git}

pnpm check
pnpm test
pnpm exec astro build --site https://elshanx.github.io

if grep -rqF 'localhost:4321' dist; then
  echo 'dist still points to localhost' >&2
  exit 1
fi

cd dist
rm -rf .git
trap 'rm -rf .git' EXIT
touch .nojekyll
git init -q -b gh-pages
git add -A
git commit -qm "deploy site"
git push -f "$remote" gh-pages
