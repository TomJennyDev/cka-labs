#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Kustomize base và overlay prod"
kubectl delete ns ck-kz --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-kz >/dev/null
$S rm -rf /opt/kz
mkd /opt/kz/base
k create deploy web --image=nginx:1.27 --dry-run=client -o yaml > /opt/kz/base/deployment.yaml
echo 'resources: [deployment.yaml]' > /opt/kz/base/kustomization.yaml
kubectl config set-context --current --namespace=ck-kz >/dev/null
echo "Namespace mặc định giờ là ck-kz."
echo "Đề: labs-ckad/d-kustomize/README.md  ·  chấm: ./lab ckad check d-kustomize"
