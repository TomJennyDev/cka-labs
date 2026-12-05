#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Tìm và gỡ release Helm đang lỗi"
helm create /tmp/ck-bad >/dev/null
helm install stuck /tmp/ck-bad -n ck-helm --create-namespace --set image.tag=khong-ton-tai --wait --timeout 20s >/dev/null 2>&1 || true
helm list -n ck-helm -a
echo "Đề: labs-ckad/d-helm-find/README.md  ·  chấm: ./lab ckad check d-helm-find"
