# Tìm Pod có liveness probe đang hỏng

Domain: Quan sát và bảo trì · 5 phút · namespace `ck-probe2`

## Cách làm

```bash
./lab ckad start o-findprobe   # dựng tình huống, đặt namespace ck-probe2
# … làm bài …
./lab ckad check o-findprobe   # chấm
./lab ckad reset o-findprobe   # dọn
```

## Đề

Namespace ck-probe2 có nhiều Pod. Một Pod có liveness probe gọi sai path nên bị restart liên tục.
Tìm Pod đó qua Events và ghi tên Pod vào /opt/bad-probe.txt, rồi sửa probe (path đúng là /).

## Gợi ý

k get events --field-selector reason=Unhealthy; Pod đang chạy không sửa được probe: xuất YAML, sửa, tạo lại

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
k run ok1 --image=nginx:1.27 -n ck-probe2
printf 'apiVersion: v1\nkind: Pod\nmetadata: {name: sick}\nspec:\n  containers:\n    - name: sick\n      image: nginx:1.27\n      livenessProbe: {httpGet: {path: /healthz, port: 80}, periodSeconds: 3, failureThreshold: 1}\n' | k apply -n ck-probe2 -f -
sleep 15
```
