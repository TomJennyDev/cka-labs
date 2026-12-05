# Lời giải: Service không có endpoint: sửa selector và targetPort

```bash
k config set-context --current --namespace=ck-fix
k get endpointslices -l kubernetes.io/service-name=api     # không có endpoint
k get svc api -o jsonpath='{.spec.selector} {.spec.ports[0].targetPort}'; echo
k get pod --show-labels
k patch svc api --type=json -p '[{"op":"replace","path":"/spec/selector","value":{"app":"api"}},{"op":"replace","path":"/spec/ports/0/targetPort","value":80}]'
k run tmp --rm -i --restart=Never --image=busybox:1.36 -- wget -qO- -T 5 http://api | head -3
```
