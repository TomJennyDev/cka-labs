#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Admission Pod Security: làm Pod hợp lệ với restricted"
kubectl delete ns ck-psa --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-psa >/dev/null
kubectl config set-context --current --namespace=ck-psa >/dev/null
echo "Namespace mặc định giờ là ck-psa."
echo "Đề: labs-ckad/e-psa/README.md  ·  chấm: ./lab ckad check e-psa"
