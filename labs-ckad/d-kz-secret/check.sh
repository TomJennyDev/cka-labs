#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -o pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }
log=$(mktemp)
(
set -e
s=$(k get deploy api -n ck-kz2 -o jsonpath='{.spec.template.spec.containers[0].env[0].valueFrom.secretKeyRef.name}')
case "$s" in api-secret-*) ;; *) exit 1;; esac
test "$(k get secret "$s" -n ck-kz2 -o jsonpath='{.data.DB_PASS}' | base64 -d)" = "s3cr3t"
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Kustomize sinh Secret và patch env vào Deployment"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
