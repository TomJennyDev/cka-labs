# Lời giải: ServiceAccount riêng, chỉ được đọc Pod

```bash
k config set-context --current --namespace=ck-rbac
k create sa reader
k create role pod-reader --verb=get,list,watch --resource=pods
k create rolebinding reader --role=pod-reader --serviceaccount=ck-rbac:reader
k run viewer --image=busybox:1.36 --overrides='{"spec":{"serviceAccountName":"reader"}}' -- sleep 3600
k auth can-i list pods --as=system:serviceaccount:ck-rbac:reader      # yes
k auth can-i delete pods --as=system:serviceaccount:ck-rbac:reader || true   # no (mã thoát 1)
```
