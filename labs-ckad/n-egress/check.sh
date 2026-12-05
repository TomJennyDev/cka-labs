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
test "$(k get netpol lockdown -n ck-np2 -o jsonpath='{.spec.policyTypes[0]}|{.spec.egress[0].ports[1].port}|{.spec.egress[1].to[0].podSelector.matchLabels.app}')" = "Egress|53|api"
test "$(k get netpol lockdown -n ck-np2 -o jsonpath='{.spec.egress[0].to[0].podSelector.matchLabels.k8s-app}')" = "kube-dns"
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Chặn egress nhưng vẫn cho DNS"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
