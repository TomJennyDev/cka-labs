# Lời giải: Cài, nâng cấp và quay lại release Helm

```bash
helm repo add podinfo https://stefanprodan.github.io/podinfo && helm repo update
helm install web podinfo/podinfo -n web --create-namespace --set replicaCount=2
helm upgrade web podinfo/podinfo -n web --set replicaCount=3
helm history web -n web
helm rollback web 1 -n web
helm get values web -n web            # giá trị đang dùng
helm list -A --all
```
