# Lời giải: Expose Deployment và gọi thử từ Pod tạm

```bash
k config set-context --current --namespace=ck-svc
k create deploy echo --image=nginx:1.27 --replicas=3
k expose deploy echo --port=8080 --target-port=80
k rollout status deploy/echo
k run tmp --rm -i --restart=Never --image=busybox:1.36 -- wget -qO- -T 5 http://echo:8080 | head -4
```
