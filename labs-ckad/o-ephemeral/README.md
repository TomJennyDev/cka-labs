# Gỡ lỗi Pod không có shell bằng container tạm

Domain: Quan sát và bảo trì · 4 phút · namespace `ck-debug`

## Cách làm

```bash
./lab ckad start o-ephemeral   # dựng tình huống, đặt namespace ck-debug
# … làm bài …
./lab ckad check o-ephemeral   # chấm
./lab ckad reset o-ephemeral   # dọn
```

## Đề

Pod app trong ck-debug dùng image không có shell. Gắn một container gỡ lỗi busybox:1.36 dùng chung
namespace tiến trình với container app để xem các tiến trình đang chạy.

## Gợi ý

k debug -it <pod> --image=… --target=<container>

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
k run app -n ck-debug --image=registry.k8s.io/pause:3.10
k wait -n ck-debug --for=condition=Ready pod/app --timeout=90s
```
