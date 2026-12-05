#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Dùng CustomResourceDefinition"
kubectl delete ns ck-crd --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-crd >/dev/null
{ k delete crd backups.stable.example.com --wait=false; } >/dev/null 2>&1 || true
kubectl config set-context --current --namespace=ck-crd >/dev/null
echo "Namespace mặc định giờ là ck-crd."
echo "Đề: labs-ckad/e-crd/README.md  ·  chấm: ./lab ckad check e-crd"
