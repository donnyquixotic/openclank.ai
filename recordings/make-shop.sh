#!/usr/bin/env bash
# Writes the sample project to the folder named, as a Git repository with a
# short history in one style, so that /commit has a style to follow and
# agents get checkouts of their own.
set -euo pipefail

src=$(cd "$(dirname "$0")" && pwd)/shop-src
dest=${1:?usage: make-shop.sh <folder>}

mkdir -p "$dest"
cd "$dest"
git init -q -b main
git config user.name "Sam Rivera"
git config user.email "sam@example.com"
git config commit.gpgsign false

commit() {
    GIT_AUTHOR_DATE="$1" GIT_COMMITTER_DATE="$1" git commit -q -m "$2"
}

mkdir -p shop tests
cp "$src/.gitignore" "$src/README.md" .
cp "$src/shop/__init__.py" "$src/shop/catalog.py" shop/
git add -A && commit "2026-11-02T10:00:00" "feat(catalog): products and their prices in cents"
cp "$src/shop/cart.py" shop/
cp "$src/tests/__init__.py" "$src/tests/test_cart.py" tests/
git add -A && commit "2026-11-03T15:20:00" "feat(cart): lines, subtotal, tax and total"
cp "$src/shop/api.py" "$src/tests/test_api.py" .
mv api.py shop/ && mv test_api.py tests/
git add -A && commit "2026-11-05T09:40:00" "feat(api): routes for products, the cart and its total"
cp "$src/shop/server.py" shop/
git add -A && commit "2026-11-06T11:05:00" "feat(server): serve the API over HTTP"
cp "$src/AGENTS.md" .
git add -A && commit "2026-11-06T11:30:00" "docs: how to run the tests"
