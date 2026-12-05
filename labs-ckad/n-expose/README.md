# Expose Deployment và gọi thử từ Pod tạm

Domain: Service và mạng · 4 phút · namespace `ck-svc`

## Cách làm

```bash
./lab ckad start n-expose   # dựng tình huống, đặt namespace ck-svc
# … làm bài …
./lab ckad check n-expose   # chấm
./lab ckad reset n-expose   # dọn
```

## Đề

Namespace ck-svc. Deployment echo (nginx:1.27, 3 replicas). Tạo Service ClusterIP echo cổng 8080 trỏ về cổng 80 của Pod,
rồi dùng một Pod busybox tạm (tự xóa) gọi http://echo:8080.

## Gợi ý

k expose --port --target-port; k run tmp --rm -it --restart=Never --image=busybox:1.36 -- wget -qO- …
