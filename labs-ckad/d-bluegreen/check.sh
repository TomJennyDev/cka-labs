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
test "$(k get svc shop -n ck-bg -o jsonpath='{.spec.selector.version}')" = "green"
if k get deploy shop-blue -n ck-bg >/dev/null 2>&1; then exit 1; fi
k rollout status deploy/shop-green -n ck-bg --timeout=120s >/dev/null
for i in $(seq 1 15); do n=$(k get endpointslices -n ck-bg -l kubernetes.io/service-name=shop -o jsonpath='{range .items[*].endpoints[*]}{.addresses[0]} {end}' | wc -w); [ "$n" = "2" ] && exit 0; sleep 2; done; exit 1
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Blue/green bằng cách đổi selector của Service"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
