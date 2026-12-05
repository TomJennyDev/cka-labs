#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Kustomize sinh Secret và patch env vào Deployment"
kubectl delete ns ck-kz2 --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-kz2 >/dev/null
$S rm -rf /opt/kz2
mkd /opt/kz2
k create deploy api --image=nginx:1.27 --dry-run=client -o yaml > /opt/kz2/deployment.yaml
kubectl config set-context --current --namespace=ck-kz2 >/dev/null
echo "Namespace mặc định giờ là ck-kz2."
echo "Đề: labs-ckad/d-kz-secret/README.md  ·  chấm: ./lab ckad check d-kz-secret"
