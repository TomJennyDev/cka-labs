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
test "$(k get backup nightly -n ck-crd -o jsonpath='{.spec.target}')" = "db"
if printf 'apiVersion: stable.example.com/v1\nkind: Backup\nmetadata: {name: bad}\nspec: {target: x}\n' | k apply -n ck-crd --dry-run=server -f - >/dev/null 2>&1; then exit 1; fi
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Dùng CustomResourceDefinition"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
