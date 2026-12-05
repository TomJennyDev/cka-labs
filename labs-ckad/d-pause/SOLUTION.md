# Lời giải: Gom nhiều thay đổi vào một lần rollout (pause/resume)

```bash
k config set-context --current --namespace=ck-roll
k create deploy api --image=nginx:1.27 --replicas=2
k rollout status deploy/api
k rollout pause deploy/api
k set image deploy/api nginx=nginx:1.28
k set resources deploy/api --requests=cpu=50m,memory=64Mi
k get rs -l app=api                 # chưa có ReplicaSet mới khi đang pause
k rollout resume deploy/api && k rollout status deploy/api
```
