#!/bin/sh
# SHA-256 digests from https://api.github.com/repos/nolabs-ai/nono/releases/tags/v<VERSION>
set -eu

if [ "$(uname -sm)" != "Darwin arm64" ]; then
    echo 'These pinned nono builds require Apple Silicon macOS.' >&2
    exit 1
fi

cd "$(dirname "$0")"
dest="$PWD/node_modules/.nono"
mkdir -p "$dest"
work=$(mktemp -d "$dest/.install.XXXXXX")
trap 'rm -f "$work/nono.tar.gz" "$work/nono"; rmdir "$work"' EXIT
cd "$work"

install_release() {
    version="$1"
    digest="$2"
    url="https://github.com/nolabs-ai/nono/releases/download/v$version/nono-v$version-aarch64-apple-darwin.tar.gz"
    curl --fail --location --proto '=https' --retry 2 --max-time 120 --silent --show-error --output nono.tar.gz "$url"
    printf '%s  nono.tar.gz\n' "$digest" | shasum -a 256 --check
    tar -xzf nono.tar.gz nono
    mkdir -p "$dest/$version"
    mv nono "$dest/$version/nono"
    printf 'Installed nono %s at %s\n' "$version" "$dest/$version/nono"
}

install_release 0.83.0 7a9f09e9384fa8cbb3cf557d3d085791f97e6e83271fc71f92361b16bf50075a
install_release 0.84.0 7979b3eeb3d3c13338e55ddeb05a2a9208cd637567c4bc16be28c377cdc5527a
