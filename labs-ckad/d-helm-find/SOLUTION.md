# Lời giải: Tìm và gỡ release Helm đang lỗi

```bash
helm list -A --pending --failed
helm list -A --pending --failed -o json | jq -r '.[] | "\(.name) \(.namespace)"' > /opt/broken-releases.txt
while read name ns; do helm uninstall "$name" -n "$ns"; done < /opt/broken-releases.txt
```
