# NodePort cố định

Domain: Service và mạng · 3 phút · namespace `ck-svc`

## Cách làm

```bash
./lab ckad start n-nodeport   # dựng tình huống, đặt namespace ck-svc
# … làm bài …
./lab ckad check n-nodeport   # chấm
./lab ckad reset n-nodeport   # dọn
```

## Đề

Namespace ck-svc. Tạo Service web-np kiểu NodePort cho Deployment echo, port 80, nodePort 30080.

## Gợi ý

k expose --type=NodePort rồi patch nodePort, hoặc k create svc nodeport --node-port
