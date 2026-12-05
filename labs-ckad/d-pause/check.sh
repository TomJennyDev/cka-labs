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
k rollout status deploy/api -n ck-roll --timeout=120s >/dev/null
test "$(k get deploy api -n ck-roll -o jsonpath='{.spec.paused}')" != "true"
test "$(k get rs -n ck-roll -l app=api --no-headers | wc -l | tr -d ' ')" = "2"
test "$(k get deploy api -n ck-roll -o jsonpath='{.spec.template.spec.containers[0].image}|{.spec.template.spec.containers[0].resources.requests.cpu}')" = "nginx:1.28|50m"
) >"$log" 2>&1
rc=$?
if [ $rc -eq 0 ]; then echo "✔ Đạt: Gom nhiều thay đổi vào một lần rollout (pause/resume)"
else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi
rm -f "$log"
exit $rc
