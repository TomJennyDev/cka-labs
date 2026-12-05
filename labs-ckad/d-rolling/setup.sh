#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Rolling update có ghi nguyên nhân, rồi quay lại bản cũ"
kubectl delete ns ck-roll --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-roll >/dev/null
kubectl config set-context --current --namespace=ck-roll >/dev/null
echo "Namespace mặc định giờ là ck-roll."
echo "Đề: labs-ckad/d-rolling/README.md  ·  chấm: ./lab ckad check d-rolling"
