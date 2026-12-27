#!/usr/bin/env bash
# Publishes each npm package in this repository to its own branch, with the package at the branch root.
#
# npm, yarn and bun cannot install a package from a subdirectory of a git repository, but they can all
# install one from a branch: `npm install github:deadlock-api/openapi-clients#npm-typescript`.
#
# Each branch holds the built contents of `npm pack`. New versions are appended as commits and never
# force-pushed, so commits pinned in users' lockfiles stay reachable.
#
# usage: publish-npm-branches.sh [remote] [package...]
set -euo pipefail

cd "$(dirname "$0")"

REMOTE=${1:-origin}
PACKAGES=("${@:2}")
if [ ${#PACKAGES[@]} -eq 0 ]; then
  PACKAGES=(typescript typescript-redux-query typescript-graphql)
fi

SOURCE_SHA=$(git rev-parse --short HEAD)
WORK_DIR=$(mktemp -d)
trap 'rm -rf "$WORK_DIR"' EXIT

for package in "${PACKAGES[@]}"; do
  branch="npm-$package"
  src="$WORK_DIR/$package"
  out="$WORK_DIR/$package-out"
  mkdir -p "$out"

  # Build from a clean export of HEAD to leave the working tree untouched
  echo "--> Building $package..."
  git archive HEAD "$package" | tar -x -C "$WORK_DIR"
  rm -rf "$src/dist"
  (cd "$src" && npm install --ignore-scripts --no-audit --no-fund)
  if ! (cd "$src" && npm run build); then
    # The typescript-redux-query generator emits code with type errors for some endpoints.
    # tsc still writes a loadable build, so publish that. Any other package has to compile.
    if [ "$package" != typescript-redux-query ] || ! node -e 'require(process.argv[1])' "$src/dist/index.js"; then
      echo "--> Building $package failed" >&2
      exit 1
    fi
    echo "--> WARNING: publishing $package despite type errors" >&2
  fi

  # The published files are already built. Without scripts and devDependencies, package managers
  # install them as is instead of trying to build again (npm pack would also re-run `prepare`).
  (cd "$src" && npm pkg delete scripts devDependencies)
  (cd "$src" && npm pack --loglevel=error --pack-destination "$out" >/dev/null)
  tar -xzf "$out"/*.tgz -C "$out"

  export GIT_INDEX_FILE="$WORK_DIR/$package.index"
  git --work-tree="$out/package" add --all --force .
  tree=$(git write-tree)
  unset GIT_INDEX_FILE

  parent=()
  head=$(git ls-remote --heads "$REMOTE" "refs/heads/$branch" | cut -f1)
  if [ -n "$head" ]; then
    git fetch --quiet --depth=1 "$REMOTE" "$head"
    if [ "$(git rev-parse "$head^{tree}")" = "$tree" ]; then
      echo "--> $branch is up to date"
      continue
    fi
    parent=(-p "$head")
  fi

  commit=$(git commit-tree "$tree" "${parent[@]}" -m "chore: Publish $package from $SOURCE_SHA")
  git push "$REMOTE" "$commit:refs/heads/$branch"
  echo "--> Published $branch"
done
