# Lời giải: Tắt token tự gắn và xin token có hạn

```bash
k create sa batch -n ck-rbac
k patch sa batch -n ck-rbac -p '{"automountServiceAccountToken":false}'
k create token batch -n ck-rbac --duration=10m > /opt/batch.token
cut -d. -f2 /opt/batch.token | tr '_-' '/+' | base64 -d 2>/dev/null | head -c 200; echo
```
