# Lời giải: Gỡ lỗi Pod không có shell bằng container tạm

```bash
k debug -it app -n ck-debug --image=busybox:1.36 --target=app -- sh
# trong shell: ps aux   (thấy tiến trình của container app)
k get pod app -n ck-debug -o jsonpath='{.spec.ephemeralContainers[*].name}'
```
