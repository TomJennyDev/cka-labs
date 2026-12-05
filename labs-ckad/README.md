# Bài tập CKAD

Dùng: `./lab ckad start <id>` → làm bài → `./lab ckad check <id>` → `./lab ckad reset <id>`.

| id | Domain | Bài | Phút | Namespace |
|---|---|---|---|---|
| `b-image` | Thiết kế và build ứng dụng | Build image, đổi tag và lưu ra file | 6 | – |
| `b-job` | Thiết kế và build ứng dụng | Job chạy 5 lần, 2 Pod song song, có hạn giờ | 4 | ck-jobs |
| `b-cron` | Thiết kế và build ứng dụng | CronJob giữ lịch sử ngắn, không chạy chồng | 4 | ck-cron |
| `b-ds` | Thiết kế và build ứng dụng | DaemonSet chạy trên mọi node, kể cả control plane | 4 | ck-ds |
| `b-sidecar` | Thiết kế và build ứng dụng | Sidecar đọc log qua emptyDir (sidecar kiểu mới) | 6 | ck-multi |
| `b-init` | Thiết kế và build ứng dụng | Init container chuẩn bị nội dung cho nginx | 5 | ck-multi |
| `b-adapter` | Thiết kế và build ứng dụng | Adapter đổi định dạng đầu ra | 6 | ck-multi |
| `b-pvc` | Thiết kế và build ứng dụng | PV tĩnh, PVC và Pod ghi dữ liệu | 7 | ck-store |
| `b-labels` | Thiết kế và build ứng dụng | Label, selector và annotation | 4 | ck-labels |
| `d-rolling` | Triển khai ứng dụng | Rolling update có ghi nguyên nhân, rồi quay lại bản cũ | 6 | ck-roll |
| `d-pause` | Triển khai ứng dụng | Gom nhiều thay đổi vào một lần rollout (pause/resume) | 4 | ck-roll |
| `d-bluegreen` | Triển khai ứng dụng | Blue/green bằng cách đổi selector của Service | 7 | ck-bg |
| `d-canary` | Triển khai ứng dụng | Canary 20% bằng số replicas | 6 | ck-canary |
| `d-helm` | Triển khai ứng dụng | Cài, nâng cấp và quay lại release Helm | 7 | – |
| `d-helm-find` | Triển khai ứng dụng | Tìm và gỡ release Helm đang lỗi | 4 | – |
| `d-kustomize` | Triển khai ứng dụng | Kustomize base và overlay prod | 8 | ck-kz |
| `d-kz-secret` | Triển khai ứng dụng | Kustomize sinh Secret và patch env vào Deployment | 7 | ck-kz2 |
| `d-hpa` | Triển khai ứng dụng | Scale và HorizontalPodAutoscaler | 4 | ck-hpa |
| `o-deprec` | Quan sát và bảo trì | Sửa manifest dùng API đã bị gỡ | 5 | ck-api |
| `o-probes` | Quan sát và bảo trì | Đủ ba loại probe | 6 | ck-probe |
| `o-findprobe` | Quan sát và bảo trì | Tìm Pod có liveness probe đang hỏng | 5 | ck-probe2 |
| `o-logs` | Quan sát và bảo trì | Lấy log đúng container, đúng khoảng | 4 | ck-logs |
| `o-debug` | Quan sát và bảo trì | Sửa Deployment bị CrashLoopBackOff | 6 | ck-debug |
| `o-top` | Quan sát và bảo trì | Pod tốn RAM nhất | 3 | – |
| `o-ephemeral` | Quan sát và bảo trì | Gỡ lỗi Pod không có shell bằng container tạm | 4 | ck-debug |
| `e-cm` | Môi trường, cấu hình và bảo mật | ConfigMap qua env, envFrom và volume | 6 | ck-cfg |
| `e-secret` | Môi trường, cấu hình và bảo mật | Secret qua volume chỉ đọc và một biến môi trường | 5 | ck-sec |
| `e-tls` | Môi trường, cấu hình và bảo mật | Secret kiểu TLS từ cặp file | 4 | ck-sec |
| `e-secctx` | Môi trường, cấu hình và bảo mật | SecurityContext không root, không leo quyền | 6 | ck-secctx |
| `e-sa` | Môi trường, cấu hình và bảo mật | ServiceAccount riêng, chỉ được đọc Pod | 6 | ck-rbac |
| `e-token` | Môi trường, cấu hình và bảo mật | Tắt token tự gắn và xin token có hạn | 3 | ck-rbac |
| `e-resources` | Môi trường, cấu hình và bảo mật | Requests, limits và lớp QoS | 4 | ck-res |
| `e-quota` | Môi trường, cấu hình và bảo mật | ResourceQuota chặn Pod quá tay | 5 | ck-quota |
| `e-limitrange` | Môi trường, cấu hình và bảo mật | LimitRange tự điền requests | 4 | ck-lr |
| `e-crd` | Môi trường, cấu hình và bảo mật | Dùng CustomResourceDefinition | 6 | ck-crd |
| `e-psa` | Môi trường, cấu hình và bảo mật | Admission Pod Security: làm Pod hợp lệ với restricted | 6 | ck-psa |
| `n-expose` | Service và mạng | Expose Deployment và gọi thử từ Pod tạm | 4 | ck-svc |
| `n-nodeport` | Service và mạng | NodePort cố định | 3 | ck-svc |
| `n-fixsvc` | Service và mạng | Service không có endpoint: sửa selector và targetPort | 6 | ck-fix |
| `n-ingress` | Service và mạng | Ingress định tuyến theo host và path | 6 | ck-ing |
| `n-netpol` | Service và mạng | NetworkPolicy chỉ cho Pod có nhãn truy cập database | 7 | ck-np |
| `n-egress` | Service và mạng | Chặn egress nhưng vẫn cho DNS | 6 | ck-np2 |
