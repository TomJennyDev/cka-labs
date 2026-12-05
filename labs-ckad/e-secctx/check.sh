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
k wait -n ck-secctx --for=condition=Ready pod/secure --timeout=60s >/dev/null
k exec -n ck-secctx secure -- id | grep -q 'uid=1000 gid=3000'
if k exec -n ck-secctx secure -- touch /x 2>/dev/null; then exit 1; fi
k exec -n ck-secctx secure -- touch /tmp/ok
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: SecurityContext không root, không leo quyền"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
