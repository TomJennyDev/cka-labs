# Lời giải: Lấy log đúng container, đúng khoảng

```bash
k config set-context --current --namespace=ck-logs
k run counter --image=busybox:1.36 -- sh -c 'i=0; while true; do echo "$i: $(date)"; i=$((i+1)); sleep 1; done'
k wait --for=condition=Ready pod/counter --timeout=60s; sleep 6
k logs counter --tail=5 > /opt/counter.log
# lần chạy trước (khi RESTARTS > 0):
# k logs counter --previous
```
