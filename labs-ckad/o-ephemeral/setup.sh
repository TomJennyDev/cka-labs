#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Gỡ lỗi Pod không có shell bằng container tạm"
kubectl delete ns ck-debug --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-debug >/dev/null
k run app -n ck-debug --image=registry.k8s.io/pause:3.10
k wait -n ck-debug --for=condition=Ready pod/app --timeout=90s
kubectl config set-context --current --namespace=ck-debug >/dev/null
echo "Namespace mặc định giờ là ck-debug."
echo "Đề: labs-ckad/o-ephemeral/README.md  ·  chấm: ./lab ckad check o-ephemeral"
