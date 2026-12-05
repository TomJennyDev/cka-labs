# Lời giải: Secret kiểu TLS từ cặp file

```bash
openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj "/CN=shop.lab" -keyout /tmp/tls.key -out /tmp/tls.crt
k create secret tls shop-tls -n ck-sec --cert=/tmp/tls.crt --key=/tmp/tls.key
k get secret shop-tls -n ck-sec -o jsonpath='{.type}'
```
