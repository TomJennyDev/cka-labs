# Lời giải: Ingress định tuyến theo host và path

```bash
k create ingress shop -n ck-ing --class=traefik \
  --rule='shop.lab/app*=app:80' --rule='shop.lab/api*=api:8080'
k describe ingress shop -n ck-ing
```
