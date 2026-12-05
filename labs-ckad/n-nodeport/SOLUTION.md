# Lời giải: NodePort cố định

```bash
k expose deploy echo -n ck-svc --name=web-np --type=NodePort --port=80
k patch svc web-np -n ck-svc --type=json -p '[{"op":"replace","path":"/spec/ports/0/nodePort","value":30080}]'
k get svc web-np -n ck-svc
```
