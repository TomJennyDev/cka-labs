#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Build image, đổi tag và lưu ra file"
mkd /opt/web
echo '<h1>web 1.0</h1>' > /opt/web/index.html
echo "Đề: labs-ckad/b-image/README.md  ·  chấm: ./lab ckad check b-image"
