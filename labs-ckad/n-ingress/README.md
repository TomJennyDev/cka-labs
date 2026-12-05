# Ingress định tuyến theo host và path

Domain: Service và mạng · 6 phút · namespace `ck-ing`

## Cách làm

```bash
./lab ckad start n-ingress   # dựng tình huống, đặt namespace ck-ing
# … làm bài …
./lab ckad check n-ingress   # chấm
./lab ckad reset n-ingress   # dọn
```

## Đề

Namespace ck-ing có Service app (cổng 80) và api (cổng 8080). Tạo Ingress shop với ingressClassName traefik
(trong đề sẽ cho tên class), host shop.lab: /app* tới app:80, /api* tới api:8080.

## Gợi ý

k create ingress --class --rule='host/path*=svc:port' (dấu * nghĩa là pathType Prefix)

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
k create svc clusterip app -n ck-ing --tcp=80:80
k create svc clusterip api -n ck-ing --tcp=8080:8080
```
