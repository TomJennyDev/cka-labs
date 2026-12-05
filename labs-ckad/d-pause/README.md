# Gom nhiều thay đổi vào một lần rollout (pause/resume)

Domain: Triển khai ứng dụng · 4 phút · namespace `ck-roll`

## Cách làm

```bash
./lab ckad start d-pause   # dựng tình huống, đặt namespace ck-roll
# … làm bài …
./lab ckad check d-pause   # chấm
./lab ckad reset d-pause   # dọn
```

## Đề

Namespace ck-roll. Tạo Deployment api (nginx:1.27, 2 replicas). Tạm dừng rollout, đổi image sang nginx:1.28
và đặt requests cpu=50m,memory=64Mi, rồi tiếp tục để mọi thay đổi ra trong một ReplicaSet mới.

## Gợi ý

k rollout pause; k set image; k set resources; k rollout resume
