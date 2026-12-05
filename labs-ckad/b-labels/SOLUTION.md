# Lời giải: Label, selector và annotation

```bash
k config set-context --current --namespace=ck-labels
for n in 1 2 3; do k run nginx$n --image=nginx:1.27 -l app=v1; done
k label pod nginx2 app=v2 --overwrite
k label pod -l 'app in (v1,v2)' tier=web
k annotate pod -l app=v2 owner=marketing
k get pod -L app,tier
```
