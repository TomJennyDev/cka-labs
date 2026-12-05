# Lời giải: Sửa Deployment bị CrashLoopBackOff

```bash
k config set-context --current --namespace=ck-debug
k get pod -l app=worker
k describe pod -l app=worker | grep -A4 'Last State'
k logs deploy/worker --previous || k logs deploy/worker   # ls: /notexist: No such file or directory
k patch deploy worker --type=json -p '[{"op":"replace","path":"/spec/template/spec/containers/0/command","value":["sh","-c","sleep 3600"]}]'
k rollout status deploy/worker
```
