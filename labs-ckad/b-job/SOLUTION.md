# Lời giải: Job chạy 5 lần, 2 Pod song song, có hạn giờ

```bash
k config set-context --current --namespace=ck-jobs
k create job calc --image=busybox:1.36 --dry-run=client -o yaml -- sh -c 'echo $((6*7))' > calc.yaml
# sửa calc.yaml bằng vim, phần spec thành như dưới:
cat > calc.yaml <<'EOF'
apiVersion: batch/v1
kind: Job
metadata: {name: calc}
spec:
  completions: 5
  parallelism: 2
  backoffLimit: 2
  activeDeadlineSeconds: 60
  template:
    spec:
      restartPolicy: Never
      containers:
        - name: calc
          image: busybox:1.36
          command: ["sh", "-c", "echo $((6*7))"]
EOF
k apply -f calc.yaml
k wait --for=condition=complete job/calc --timeout=120s
k logs job/calc            # một Pod bất kỳ của Job
```
