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
k rollout status deploy/echo -n ck-svc --timeout=120s >/dev/null
test "$(k get svc echo -n ck-svc -o jsonpath='{.spec.ports[0].port}/{.spec.ports[0].targetPort}')" = "8080/80"
k run tmp-check -n ck-svc --rm -i --restart=Never --image=busybox:1.36 -- wget -qO- -T 5 http://echo:8080 | grep -q nginx
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Expose Deployment và gọi thử từ Pod tạm"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
