# Lời giải: Scale và HorizontalPodAutoscaler

```bash
k config set-context --current --namespace=ck-hpa
k create deploy load --image=nginx:1.27
k set resources deploy/load --requests=cpu=50m
k scale deploy/load --replicas=3
k autoscale deploy/load --min=2 --max=6 --cpu=70%
k get hpa load
```
