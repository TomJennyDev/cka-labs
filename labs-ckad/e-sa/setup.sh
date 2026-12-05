#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · ServiceAccount riêng, chỉ được đọc Pod"
kubectl delete ns ck-rbac --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-rbac >/dev/null
kubectl config set-context --current --namespace=ck-rbac >/dev/null
echo "Namespace mặc định giờ là ck-rbac."
echo "Đề: labs-ckad/e-sa/README.md  ·  chấm: ./lab ckad check e-sa"
