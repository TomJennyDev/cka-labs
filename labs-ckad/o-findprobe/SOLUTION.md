# Lời giải: Tìm Pod có liveness probe đang hỏng

```bash
k config set-context --current --namespace=ck-probe2
k get events --field-selector reason=Unhealthy -o custom-columns=POD:.involvedObject.name,MSG:.message
k get events --field-selector reason=Unhealthy -o jsonpath='{.items[0].involvedObject.name}' > /opt/bad-probe.txt
k get pod sick -o yaml > sick.yaml
sed -i 's#path: /healthz#path: /#' sick.yaml
k replace --force -f sick.yaml
```
