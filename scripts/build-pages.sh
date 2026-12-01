#!/usr/bin/env bash
set -eu

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
repo_dir="$(cd -- "$script_dir/.." && pwd)"
output_dir="${1:-site}"

cd "$repo_dir"
mkdir -p "$output_dir"
cp -R css fonts images js "$output_dir/"

sed \
  -e 's/storefront\.jsp/index.html/g' \
  -e 's/login\.jsp/login.html/g' \
  -e 's/registration\.jsp/registration.html/g' \
  storefront.jsp > "$output_dir/index.html"

sed \
  -e 's/storefront\.jsp/index.html/g' \
  -e 's/login\.jsp/login.html/g' \
  -e 's/registration\.jsp/registration.html/g' \
  -e '/vendor\/jquery\/jquery.min.js/d' \
  login.jsp > "$output_dir/login.html"

sed \
  -e 's/storefront\.jsp/index.html/g' \
  -e 's/login\.jsp/login.html/g' \
  -e 's/registration\.jsp/registration.html/g' \
  -e '/vendor\/jquery\/jquery.min.js/d' \
  registration.jsp > "$output_dir/registration.html"

if grep -R -n '\.jsp' "$output_dir" --include='*.html'; then
  echo 'Static Pages output still contains JSP links.' >&2
  exit 1
fi