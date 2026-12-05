# Lời giải: Rolling update có ghi nguyên nhân, rồi quay lại bản cũ

```bash
k config set-context --current --namespace=ck-roll
k create deploy web --image=nginx:1.27 --replicas=3
k patch deploy web -p '{"spec":{"strategy":{"rollingUpdate":{"maxSurge":1,"maxUnavailable":0}}}}'
k rollout status deploy/web
k set image deploy/web nginx=nginx:1.28
k annotate deploy/web kubernetes.io/change-cause="upgrade to 1.28"
k rollout status deploy/web
k rollout history deploy/web
k rollout undo deploy/web --to-revision=1 && k rollout status deploy/web
k get deploy web -o jsonpath='{.spec.template.spec.containers[0].image}'
```
