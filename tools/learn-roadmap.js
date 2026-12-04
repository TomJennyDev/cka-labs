/* ---------- 0.2 Mindmap khái niệm Kubernetes ----------
   Gốc ở giữa, 10 nhánh đánh số theo thứ tự học (theo chiều kim đồng hồ: bên phải từ trên xuống, rồi bên trái từ dưới lên).
   Mỗi khái niệm: t tên, d định nghĩa, k lệnh/field đáng nhớ, l bài học kỹ. MMR: quan hệ giữa các khái niệm.
   Ôn: chế độ ôn che tên khái niệm; ôn theo nhánh có lịch giãn dần (store "mmRev"). Trạng thái mở/gập ở store "mm". */
const MMT = { id: "root", t: "Kubernetes", d: "Nền tảng chạy container trên nhiều máy: bạn khai báo trạng thái mong muốn bằng YAML, các controller liên tục kéo thực tế về đúng như vậy.", l: "overview", c: [
  { id: "b1", t: "Kiến trúc cluster", wk: "Tuần 1", side: 1, d: "Các thành phần tạo nên một cluster và cách chúng phối hợp.", l: "arch", c: [
    { id: "cp", t: "Control plane", d: "Bộ não của cluster: nhận lệnh, lưu trạng thái, ra quyết định. Với kubeadm, các thành phần chạy dưới dạng static Pod trên node control plane.", k: "k get pods -n kube-system\nls /etc/kubernetes/manifests", l: "arch", c: [
      { id: "apiserver", t: "kube-apiserver", d: "Cửa duy nhất của cluster, nghe cổng 6443. Mọi lệnh kubectl và mọi thành phần đều đi qua nó: xác thực → phân quyền → admission → ghi etcd.", l: "flow" },
      { id: "etcd", t: "etcd", d: "Kho key-value lưu toàn bộ trạng thái cluster: mỗi object một key /registry/<loại>/<namespace>/<tên>, value là protobuf chứa cả spec lẫn status. Chỉ apiserver đọc/ghi trực tiếp. Mất etcd là mất cluster, nên phải sao lưu. Ví dụ chi tiết ở bài 1.1, thẻ etcd.", k: "etcdctl get /registry --prefix --keys-only\netcdctl snapshot save /opt/etcd.db", l: "arch" },
      { id: "sched", t: "kube-scheduler", d: "Chọn node cho Pod chưa có nodeName: loại node không đạt (Filter), chấm điểm node còn lại (Score), rồi ghi nodeName. Không tự chạy Pod.", l: "sched" },
      { id: "cmgr", t: "kube-controller-manager", d: "Chạy các controller (Deployment, ReplicaSet, Node, Job, EndpointSlice…). Mỗi controller liên tục kéo thực tế về đúng spec.", l: "mech" },
      { id: "ccm", t: "cloud-controller-manager", d: "Nói chuyện với nhà cung cấp cloud: tạo load balancer cho Service LoadBalancer, quản lý route và máy ảo. Cluster tự dựng thường không có.", l: "arch" }] },
    { id: "wnode", t: "Worker node", d: "Máy chạy Pod. Mỗi node có kubelet, container runtime và kube-proxy (hoặc phần thay thế bằng eBPF).", k: "k get nodes -o wide\nk describe node node01", l: "arch", c: [
      { id: "kubelet", t: "kubelet", d: "Agent trên mỗi node: nhận Pod được gán cho node, gọi runtime tạo container, chạy probe, báo status về apiserver. Chạy bằng systemd, không phải Pod.", k: "systemctl status kubelet\njournalctl -u kubelet", l: "flow" },
      { id: "cri", t: "Container runtime", d: "containerd hoặc CRI-O. Nhận lệnh của kubelet qua CRI, kéo image, gọi runc tạo container.", k: "crictl ps\ncrictl logs <id>", l: "linux" },
      { id: "kproxy", t: "kube-proxy", d: "Biến Service thành rule iptables, IPVS hoặc nftables trên mọi node, để IP ảo của Service dẫn tới Pod thật.", l: "network" },
      { id: "cni", t: "CNI plugin", d: "Cấp IP cho Pod và nối Pod vào mạng (Flannel, Calico, Cilium…). Chưa cài CNI thì node NotReady.", l: "podnet" }] },
    { id: "mech", t: "Cơ chế chung", d: "Các ý tưởng dùng ở mọi object.", l: "mech", c: [
      { id: "spec", t: "spec & status", d: "spec là điều bạn muốn, status là thực tế. Bạn chỉ viết spec; controller và kubelet cập nhật status.", k: "k get deploy web -o yaml", l: "mech" },
      { id: "loop", t: "Vòng điều hòa", d: "Controller watch object, so spec với thực tế, sửa phần lệch, lặp mãi. Vì vậy xóa một Pod của Deployment thì Pod mới tự xuất hiện.", l: "mech" },
      { id: "label", t: "Label & selector", d: "Label là cặp key=value gắn lên object; selector chọn object theo label. Service, Deployment, NetworkPolicy nối với Pod bằng cách này.", k: "k get pods --show-labels\nk get pods -l app=web", l: "mech" },
      { id: "ns", t: "Namespace", d: "Chia cluster thành các vùng tên riêng; quota, RBAC, NetworkPolicy áp theo namespace. Node, PV, StorageClass không thuộc namespace nào.", k: "k config set-context --current --namespace=dev", l: "mech" },
      { id: "owner", t: "ownerReferences", d: "Object con ghi ai là cha. Xóa cha thì garbage collector dọn con theo dây chuyền: Deployment → ReplicaSet → Pod.", l: "mech" },
      { id: "static", t: "Static Pod", d: "Pod do kubelet đọc thẳng từ file trên node, không qua scheduler. Control plane của kubeadm chạy kiểu này.", k: "/etc/kubernetes/manifests", l: "arch" }] }] },
  { id: "b2", t: "Pod & container", wk: "Tuần 2", side: 1, d: "Thứ thật sự chạy trên node: Pod bọc một hoặc vài container.", l: "container", c: [
    { id: "pod", t: "Pod", d: "Đơn vị nhỏ nhất Kubernetes chạy: một hoặc vài container chung IP, chung localhost, có thể chung volume. Pod dùng một lần: chết thì được thay bằng Pod mới với IP mới.", k: "k run web --image=nginx\nk get pod web -o yaml", l: "container", c: [
      { id: "pause", t: "Container pause", d: "Container nhỏ giữ network namespace của Pod; các container khác trong Pod nhập vào namespace đó.", l: "linux" },
      { id: "phase", t: "Phase", d: "Pending → Running → Succeeded hoặc Failed; Unknown khi mất liên lạc với node. Cột STATUS của kubectl chi tiết hơn (CrashLoopBackOff, ImagePullBackOff…).", l: "trouble" },
      { id: "restart", t: "restartPolicy", d: "Always (mặc định), OnFailure, Never. Pod của Job chỉ được OnFailure hoặc Never.", l: "jobs" }] },
    { id: "ctr", t: "Container", d: "Một tiến trình bị cô lập bằng namespace (thấy được gì) và cgroup (dùng được bao nhiêu). Không phải máy ảo.", l: "container", c: [
      { id: "image", t: "Image", d: "Các lớp chỉ đọc; container thêm một lớp ghi, mất khi container bị tạo lại. Tag có thể bị ghi đè, digest @sha256 thì không.", k: "imagePullPolicy · imagePullSecrets", l: "image" },
      { id: "nscg", t: "namespace & cgroup", d: "namespace: pid, net, mnt, uts, ipc, user. cgroup giới hạn CPU, RAM. limits của Kubernetes chính là cgroup.", l: "linux" }] },
    { id: "multi", t: "Nhiều container", d: "Các mẫu đặt nhiều container trong một Pod.", l: "multi", c: [
      { id: "init", t: "initContainers", d: "Chạy lần lượt trước container chính, mỗi cái phải thành công. Dùng để chờ phụ thuộc hoặc chuẩn bị file.", l: "multi" },
      { id: "sidecar", t: "Sidecar", d: "Container phụ chạy song song suốt đời Pod (gom log, proxy). Kiểu gốc: khai trong initContainers với restartPolicy: Always.", l: "multi" },
      { id: "ephem", t: "Ephemeral container", d: "Gắn tạm vào Pod đang chạy để gỡ lỗi, khi image của app không có shell.", k: "k debug -it pod/web --image=busybox:1.36", l: "obs" }] },
    { id: "probes", t: "Probe", d: "kubelet kiểm tra sức khỏe container bằng httpGet, tcpSocket, exec hoặc grpc.", l: "probes", c: [
      { id: "startup", t: "startupProbe", d: "Cho app khởi động chậm thêm thời gian. Khi chưa đạt thì liveness và readiness chưa chạy.", l: "probes" },
      { id: "live", t: "livenessProbe", d: "Hỏng liên tiếp quá failureThreshold lần → kubelet restart container.", l: "probes" },
      { id: "ready", t: "readinessProbe", d: "Hỏng → Pod không Ready, bị rút khỏi EndpointSlice của Service. Không bị restart.", l: "probes" }] }] },
  { id: "b3", t: "Workload", wk: "Tuần 2", side: 1, d: "Controller tạo và giữ Pod cho bạn. Gần như không ai tạo Pod trần trong thực tế.", l: "kinds", c: [
    { id: "deploy", t: "Deployment", d: "Chạy app không trạng thái với số bản sao cố định. Đổi Pod template thì rolling update qua ReplicaSet mới, có thể rollback.", k: "k create deploy web --image=nginx --replicas=3\nk rollout undo deploy/web", l: "workloads", c: [
      { id: "rs", t: "ReplicaSet", d: "Giữ đúng số Pod khớp selector. Deployment tạo và quản lý nó; hiếm khi tạo tay.", l: "kinds" },
      { id: "strat", t: "Chiến lược cập nhật", d: "RollingUpdate (maxSurge thêm bao nhiêu, maxUnavailable bớt bao nhiêu) hoặc Recreate (xóa hết rồi tạo, có downtime).", l: "workloads" }] },
    { id: "sts", t: "StatefulSet", d: "Pod có tên cố định (db-0, db-1), tạo và xóa lần lượt, mỗi Pod một PVC riêng qua volumeClaimTemplates. Cần một headless Service.", l: "kinds" },
    { id: "ds", t: "DaemonSet", d: "Mỗi node khớp điều kiện chạy đúng một Pod: agent log, monitoring, CNI, kube-proxy.", l: "kinds" },
    { id: "job", t: "Job", d: "Chạy Pod tới khi thành công đủ completions; parallelism, backoffLimit, activeDeadlineSeconds.", k: "k create job hello --image=busybox:1.36 -- echo hi", l: "jobs", c: [
      { id: "cron", t: "CronJob", d: "Tạo Job theo lịch cron 5 trường; concurrencyPolicy, số Job giữ lại, timeZone.", k: "k create cronjob c --image=busybox:1.36 --schedule='*/5 * * * *' -- date", l: "jobs" }] },
    { id: "hpa", t: "HorizontalPodAutoscaler", d: "Tự đổi số replicas theo CPU, RAM hoặc metric khác. Cần metrics-server và requests trên container.", k: "k autoscale deploy web --cpu=50% --min=2 --max=10", l: "scale" },
    { id: "pdb", t: "PodDisruptionBudget", d: "Giới hạn số Pod được phép bị đuổi cùng lúc khi drain hay bảo trì.", l: "best" }] },
  { id: "b4", t: "Cấu hình", wk: "Tuần 2", side: 1, d: "Tách cấu hình và bí mật khỏi image.", l: "config", c: [
    { id: "cfgm", t: "ConfigMap", d: "Cấu hình dạng key-value hoặc nguyên file.", k: "k create cm app --from-literal=MODE=prod --from-file=app.conf", l: "config" },
    { id: "secret", t: "Secret", d: "Như ConfigMap nhưng cho dữ liệu nhạy cảm. Chỉ mã hóa base64, không phải mã hóa thật: cần RBAC chặt và bật mã hóa etcd.", k: "k create secret generic db --from-literal=pass=s3cret", l: "config" },
    { id: "envvol", t: "env hay volume", d: "env/envFrom: đọc một lần lúc container khởi động. Mount thành volume: file tự cập nhật sau ít phút (trừ subPath).", l: "config" },
    { id: "downward", t: "Downward API", d: "Đưa thông tin của chính Pod (tên, namespace, IP, label, limits) vào env hoặc file.", l: "config" }] },
  { id: "b5", t: "Scheduling & tài nguyên", wk: "Tuần 3", side: 1, d: "Pod được bao nhiêu tài nguyên và chạy ở node nào.", l: "sched", c: [
    { id: "res", t: "requests & limits", d: "requests: lượng scheduler đặt chỗ. limits: trần. Vượt limit RAM → OOMKilled (exit 137); vượt limit CPU → bị bóp, không bị giết.", k: "k set resources deploy web --requests=cpu=100m,memory=128Mi --limits=memory=256Mi", l: "perf", c: [
      { id: "qos", t: "QoS class", d: "Guaranteed (requests = limits cho mọi container), Burstable, BestEffort (không khai gì). Node thiếu RAM thì BestEffort bị đuổi trước.", l: "perf" }] },
    { id: "nsel", t: "nodeSelector", d: "Pod chỉ lên node có đủ các label đã ghi.", k: "k label node node01 disk=ssd", l: "sched" },
    { id: "aff", t: "Affinity", d: "nodeAffinity (required/preferred) theo label của node; podAffinity / podAntiAffinity theo Pod đang chạy: đặt gần nhau hoặc tách nhau.", l: "sched" },
    { id: "taint", t: "Taint & toleration", d: "Taint trên node đẩy Pod ra (NoSchedule, PreferNoSchedule, NoExecute). Toleration trong Pod cho phép vào, nhưng không kéo Pod tới node đó.", k: "k taint node node01 gpu=true:NoSchedule\nk taint node node01 gpu=true:NoSchedule-", l: "sched" },
    { id: "spread", t: "topologySpread", d: "topologySpreadConstraints rải Pod đều qua node hoặc zone theo maxSkew.", l: "sched" },
    { id: "prio", t: "PriorityClass", d: "Pod ưu tiên cao có thể đẩy Pod ưu tiên thấp ra (preemption) khi thiếu chỗ.", l: "sched" },
    { id: "quota", t: "ResourceQuota", d: "Trần tổng CPU, RAM, số object cho một namespace. Có quota CPU/RAM thì Pod phải khai requests/limits, không thì bị từ chối.", k: "k create quota q --hard=pods=10,requests.cpu=2", l: "scale" },
    { id: "lr", t: "LimitRange", d: "Giá trị mặc định và min/max cho từng container trong namespace.", l: "scale" }] },
  { id: "b6", t: "Lưu trữ", wk: "Tuần 3", side: -1, d: "Dữ liệu sống lâu hơn container và Pod.", l: "volumes", c: [
    { id: "vol", t: "Volume", d: "Thư mục gắn vào container: khai ở spec.volumes, gắn bằng volumeMounts trong container.", l: "volumes", c: [
      { id: "empty", t: "emptyDir", d: "Thư mục trống sống và chết cùng Pod; các container trong Pod dùng chung.", l: "volumes" },
      { id: "hostp", t: "hostPath", d: "Gắn thư mục của node vào Pod. Rủi ro bảo mật và dính Pod vào một node.", l: "volumes" },
      { id: "proj", t: "configMap · secret · projected", d: "Đưa ConfigMap, Secret, token ServiceAccount vào container thành file.", l: "volumes" }] },
    { id: "pv", t: "PersistentVolume", d: "Ổ đĩa ở mức cluster (không thuộc namespace), do admin tạo tay hoặc StorageClass cấp tự động.", l: "pv", c: [
      { id: "am", t: "accessModes", d: "RWO: một node ghi; ROX: nhiều node đọc; RWX: nhiều node ghi; RWOP: một Pod.", l: "pv" },
      { id: "reclaim", t: "Reclaim policy", d: "Retain giữ ổ và dữ liệu khi PVC bị xóa; Delete xóa ổ theo.", l: "pv" }] },
    { id: "pvc", t: "PersistentVolumeClaim", d: "Yêu cầu dung lượng của app trong namespace; bind một-một với một PV khớp. Pod mount PVC, không mount PV.", k: "k get pvc,pv", l: "pv" },
    { id: "sc", t: "StorageClass", d: "Mẫu để cấp PV tự động qua CSI. volumeBindingMode WaitForFirstConsumer: chờ Pod được xếp chỗ rồi mới cấp ổ.", k: "k get sc", l: "storage" },
    { id: "csi", t: "CSI driver", d: "Chuẩn plugin để Kubernetes nói chuyện với mọi hệ lưu trữ (EBS, Ceph, NFS…).", l: "storage" },
    { id: "snap", t: "VolumeSnapshot", d: "Chụp nhanh một PVC qua CSI; khôi phục bằng PVC mới có dataSource trỏ tới snapshot.", l: "storage" }] },
  { id: "b7", t: "Mạng", wk: "Tuần 4", side: -1, d: "Pod gọi nhau, Service, DNS và đường vào từ bên ngoài.", l: "reqflow", c: [
    { id: "podip", t: "Mạng Pod", d: "Mỗi Pod một IP; Pod gọi nhau trực tiếp không NAT, kể cả khác node. CNI lo phần này.", l: "podnet" },
    { id: "svc", t: "Service", d: "Tên và IP ảo ổn định đứng trước một nhóm Pod chọn bằng selector; kube-proxy chia tải tới các Pod.", k: "k expose deploy web --port=80 --target-port=8080", l: "network", c: [
      { id: "cip", t: "ClusterIP", d: "Kiểu mặc định; chỉ gọi được từ trong cluster.", l: "network" },
      { id: "np", t: "NodePort", d: "Thêm một cổng 30000–32767 trên mọi node, dẫn vào Service.", l: "network" },
      { id: "lb", t: "LoadBalancer", d: "Thêm load balancer bên ngoài (cloud hoặc MetalLB) trỏ vào nodePort.", l: "network" },
      { id: "headless", t: "Headless", d: "clusterIP: None: DNS trả thẳng IP từng Pod. StatefulSet dùng để có tên db-0.db.", l: "network" },
      { id: "ports", t: "port · targetPort · nodePort", d: "nodePort: cổng trên node. port: cổng của ClusterIP. targetPort: cổng app nghe. containerPort chỉ là khai báo.", l: "reqflow" }] },
    { id: "eps", t: "EndpointSlice", d: "Danh sách IP:port của các Pod Ready khớp selector của Service. Rỗng nghĩa là selector sai hoặc Pod chưa Ready.", k: "k get endpointslice -l kubernetes.io/service-name=web", l: "network" },
    { id: "dns", t: "DNS (CoreDNS)", d: "Phân giải <svc>.<ns>.svc.cluster.local ra ClusterIP. Nhờ search domain trong resolv.conf, Pod gọi được tên ngắn.", k: "k exec web -- nslookup catalog", l: "dns" },
    { id: "ing", t: "Ingress", d: "Luật HTTP(S) theo host và path dẫn tới Service. Phải có Ingress controller và IngressClass mới chạy.", k: "k create ingress web --rule='shop.local/*=web:80'", l: "ingress", c: [
      { id: "ingc", t: "Ingress controller", d: "Pod (nginx, Traefik…) đọc Ingress, kết thúc TLS rồi gọi thẳng IP Pod lấy từ EndpointSlice.", l: "reqflow" }] },
    { id: "gw", t: "Gateway API", d: "Thế hệ sau của Ingress, tách vai: GatewayClass (nhà cung cấp) → Gateway (cổng nghe) → HTTPRoute (luật của app).", l: "gateway" },
    { id: "netpol", t: "NetworkPolicy", d: "Tường lửa cho Pod theo label, namespace, IP. Pod bị một policy chọn thì chỉ nhận/gửi traffic được cho phép. Cần CNI hỗ trợ.", l: "netpol" }] },
  { id: "b8", t: "Bảo mật", wk: "Tuần 5", side: -1, d: "Ai được gọi API, được làm gì, và Pod chạy với quyền gì.", l: "security", c: [
    { id: "authn", t: "Xác thực", d: "Ai đang gọi: chứng chỉ client trong kubeconfig, token ServiceAccount, OIDC. Kubernetes không có object User.", k: "k config view --minify", l: "security" },
    { id: "sa", t: "ServiceAccount", d: "Danh tính để Pod gọi API; token được gắn tự động vào Pod.", k: "k create sa app", l: "security" },
    { id: "rbac", t: "RBAC", d: "Phân quyền: Role liệt kê verb trên resource; Binding gán Role cho user, group hoặc ServiceAccount.", k: "k create role r --verb=get,list --resource=pods\nk auth can-i list pods --as=system:serviceaccount:dev:app", l: "security", c: [
      { id: "role", t: "Role · ClusterRole", d: "Role trong một namespace; ClusterRole cho cả cluster hoặc cho tài nguyên không thuộc namespace.", l: "security" },
      { id: "rb", t: "RoleBinding · ClusterRoleBinding", d: "Gán quyền cho chủ thể. RoleBinding trỏ được tới ClusterRole nhưng chỉ có hiệu lực trong namespace của nó.", l: "security" }] },
    { id: "adm", t: "Admission", d: "Chặn hoặc sửa request sau khi đã qua phân quyền: ResourceQuota, LimitRange, Pod Security Admission, webhook.", l: "security", c: [
      { id: "psa", t: "Pod Security Admission", d: "Gắn label lên namespace để áp mức privileged, baseline hoặc restricted (enforce, warn, audit).", l: "security" }] },
    { id: "sctx", t: "securityContext", d: "Thiết lập bảo mật cho Pod/container: runAsNonRoot, runAsUser, capabilities drop ALL, readOnlyRootFilesystem, allowPrivilegeEscalation: false.", l: "security" }] },
  { id: "b9", t: "Vận hành cluster", wk: "Tuần 5", side: -1, d: "Dựng, nâng cấp, sao lưu cluster và đóng gói ứng dụng.", l: "ops", c: [
    { id: "kadm", t: "kubeadm", d: "Công cụ dựng cluster: init control plane, join node, cấp chứng chỉ, nâng cấp.", k: "kubeadm init\nkubeadm token create --print-join-command", l: "ops", c: [
      { id: "upg", t: "Nâng cấp", d: "Từng minor một, control plane trước: kubeadm upgrade plan/apply, rồi drain → nâng kubelet → uncordon từng node.", l: "ops" },
      { id: "cert", t: "Chứng chỉ", d: "Nằm ở /etc/kubernetes/pki, hạn 1 năm; kiểm tra và gia hạn bằng kubeadm certs.", k: "kubeadm certs check-expiration", l: "wire" }] },
    { id: "etcdb", t: "Sao lưu etcd", d: "etcdctl snapshot save (kèm --cacert --cert --key). Khôi phục bằng etcdutl snapshot restore ra thư mục mới rồi trỏ manifest etcd sang.", l: "ops" },
    { id: "drain", t: "cordon & drain", d: "cordon: node không nhận Pod mới. drain: cordon rồi đuổi Pod (tôn trọng PDB). Xong việc: uncordon.", k: "k drain node01 --ignore-daemonsets --delete-emptydir-data", l: "ops" },
    { id: "helm", t: "Helm", d: "Trình quản lý gói: chart + values → release, có upgrade và rollback.", k: "helm upgrade --install web ./chart -f values.yaml", l: "best" },
    { id: "kust", t: "Kustomize", d: "Ghép YAML không cần template: base + overlay + patch.", k: "k apply -k overlays/prod", l: "best" },
    { id: "crd", t: "CRD & Operator", d: "CRD thêm loại object mới vào API; operator là controller quản lý loại đó (cert-manager, Prometheus…).", k: "k get crd\nk explain certificate.spec", l: "best" }] },
  { id: "b10", t: "Quan sát & gỡ lỗi", wk: "Tuần 6", side: -1, d: "Nhìn vào đâu khi có gì đó không chạy.", l: "tslogic", c: [
    { id: "desc", t: "describe", d: "Gom spec, status, điều kiện và events của một object: chỗ đầu tiên nên nhìn.", k: "k describe pod web", l: "tslogic" },
    { id: "events", t: "Events", d: "Ghi lại những gì vừa xảy ra (FailedScheduling, BackOff, FailedMount…); mặc định giữ khoảng 1 giờ.", k: "k get events --sort-by=.lastTimestamp", l: "obs" },
    { id: "logs", t: "Logs", d: "stdout/stderr của container; --previous cho lần chạy trước khi crash, -c chọn container.", k: "k logs web -c app --previous", l: "obs" },
    { id: "metrics", t: "metrics-server & top", d: "Thu CPU/RAM từ kubelet; cần cho k top và HPA.", k: "k top pods --sort-by=memory", l: "obs" },
    { id: "nodeside", t: "Phía node", d: "Khi kubectl không giúp được: journalctl -u kubelet, crictl ps / logs, systemctl status containerd.", l: "trouble" },
    { id: "flow", t: "Quy trình gỡ lỗi", d: "Đọc STATUS → describe/events → logs → kiểm tầng tiếp theo. Tìm mắt xích đầu tiên bị hỏng.", l: "tslogic", c: [
      { id: "pending", t: "Pending", d: "Scheduler không xếp được: thiếu tài nguyên, taint, affinity, PVC chưa bind.", l: "trouble" },
      { id: "crash", t: "CrashLoopBackOff", d: "Container chạy rồi thoát liên tục. Xem logs --previous và exit code (137 = OOMKilled).", l: "trouble" },
      { id: "imgerr", t: "ImagePullBackOff", d: "Sai tên hoặc tag image, registry riêng thiếu imagePullSecrets, node không ra được mạng.", l: "trouble" }] }] }
] };
/* quan hệ: [từ, tới, nhãn] */
const MMR = [
  ["apiserver", "etcd", "chỉ apiserver đọc/ghi"], ["sched", "pod", "ghi nodeName"], ["kubelet", "cri", "gọi qua CRI"], ["kubelet", "pod", "chạy và báo status"],
  ["kubelet", "static", "đọc file manifest"], ["cmgr", "loop", "chạy các vòng điều hòa"], ["cri", "image", "kéo về"], ["cni", "podip", "cấp IP"],
  ["deploy", "rs", "tạo và sở hữu"], ["rs", "pod", "giữ đủ số Pod"], ["owner", "rs", "xóa cha dọn con"], ["sts", "headless", "cần"], ["sts", "pvc", "volumeClaimTemplates"],
  ["ds", "pod", "mỗi node một Pod"], ["cron", "job", "tạo theo lịch"], ["job", "pod", "chạy tới khi xong"], ["hpa", "deploy", "đổi replicas"], ["hpa", "metrics", "đọc số đo"],
  ["pdb", "drain", "giới hạn số Pod bị đuổi"], ["cfgm", "pod", "env hoặc volume"], ["secret", "pod", "env hoặc volume"], ["proj", "cfgm", "đưa thành file"],
  ["res", "sched", "requests để xếp chỗ"], ["res", "nscg", "limits = cgroup"], ["lr", "res", "điền mặc định"], ["quota", "adm", "thực thi ở admission"],
  ["taint", "sched", "scheduler tôn trọng"], ["nsel", "label", "chọn node theo label"], ["svc", "label", "chọn Pod bằng selector"], ["svc", "eps", "sinh ra"],
  ["ready", "eps", "hỏng thì bị rút"], ["kproxy", "svc", "biến thành rule"], ["dns", "svc", "tên → ClusterIP"], ["ing", "svc", "chuyển tới"], ["ingc", "eps", "lấy IP Pod"],
  ["gw", "svc", "HTTPRoute → Service"], ["lb", "ccm", "cloud tạo LB"], ["netpol", "label", "chọn Pod bằng label"], ["netpol", "cni", "CNI thực thi"],
  ["pvc", "pv", "bind một-một"], ["sc", "pv", "cấp tự động"], ["sc", "csi", "dùng provisioner"], ["vol", "pvc", "Pod mount PVC"], ["snap", "pvc", "chụp"],
  ["rb", "role", "trỏ tới"], ["rb", "sa", "cấp quyền cho"], ["sa", "pod", "gắn vào Pod"], ["psa", "sctx", "kiểm tra"], ["authn", "apiserver", "bước đầu của request"],
  ["etcdb", "etcd", "sao lưu"], ["upg", "drain", "từng node"], ["crd", "loop", "operator = controller"], ["events", "desc", "hiện ở cuối"], ["crash", "logs", "xem --previous"],
  ["pending", "sched", "scheduler không xếp được"], ["imgerr", "image", "kéo image lỗi"]
];
const MM_GAP = [1, 3, 7, 14, 30], MM_DAY = 864e5;
const MM_F = ["700 18px", "700 14.5px", "500 13.5px", "400 12.5px"], MM_H = [48, 34, 28, 24], MM_PAD = [18, 13, 10, 8], MM_VG = [0, 14, 7, 4], MM_HG = [56, 40, 34, 0];

function mmInit() {
  const box = $("#mmBox"), map = $("#mmMap"), vp = $("#mmVp"), A = {}, P = {};
  const walk = (n, p, d, b) => { A[n.id] = n; P[n.id] = p; n.depth = d; n.br = b; (n.c || []).forEach(k => walk(k, n, d + 1, d === 0 ? k : b)); };
  walk(MMT, null, 0, null);
  const BR = MMT.c, bnum = b => BR.indexOf(b) + 1;
  const narrow = () => map.clientWidth < 600;
  const st = store.get("mm", null) || { open: Object.fromEntries([["root", 1]].concat(narrow() ? [] : BR.map(b => [b.id, 1]))), rec: false, all: false };
  let rev = store.get("mmRev", {}), shown = {}, sel = null, revB = null, T = { x: 0, y: 0, k: 1 };
  const save = () => store.set("mm", st);
  const ctx = document.createElement("canvas").getContext("2d"), fam = getComputedStyle(document.body).fontFamily;
  const tw = (s, d) => { ctx.font = MM_F[d] + " " + fam; return ctx.measureText(s).width; };
  const isOpen = n => !!st.open[n.id] && !!(n.c && n.c.length);
  const vis = n => { for (let p = P[n.id]; p; p = P[p.id]) if (!st.open[p.id]) return false; return true; };
  const hidden = n => n.depth >= 2 && (st.rec || (revB && n.br.id === revB)) && !shown[n.id];
  const lbl = n => n.depth === 1 ? bnum(n) + "  " + n.t : n.t;
  const gap = r => MM_GAP[Math.min(r.n, MM_GAP.length - 1)] * MM_DAY;
  const due = b => { const r = rev[b.id]; return !!(r && Date.now() - r.t >= gap(r)); };
  const setT = () => vp.setAttribute("transform", "translate(" + T.x + "," + T.y + ") scale(" + T.k + ")");
  const layout = () => {
    const size = n => { n.w = Math.ceil(tw(lbl(n), n.depth)) + MM_PAD[n.depth] * 2; n.h = MM_H[n.depth]; const ks = isOpen(n) ? n.c : []; ks.forEach(size); n.H = Math.max(n.h + MM_VG[n.depth], ks.reduce((a, k) => a + k.H, 0)); };
    const place = (n, x, top, dir) => {
      n.dir = dir; n.y = top + n.H / 2; n.x = dir > 0 ? x : x - n.w;
      if (!isOpen(n)) return; let t = top + (n.H - n.c.reduce((a, k) => a + k.H, 0)) / 2;
      n.c.forEach(k => { place(k, dir > 0 ? n.x + n.w + MM_HG[n.depth] : n.x - MM_HG[n.depth], t, dir); t += k.H; });
    };
    size(MMT); MMT.x = -MMT.w / 2; MMT.y = 0; MMT.dir = 0;
    if (!isOpen(MMT)) return;
    const one = narrow(); /* màn hẹp: mọi nhánh sang phải, xếp 1 → 10 từ trên xuống */
    [1, -1].forEach(dir => { const ks = one ? (dir > 0 ? BR : []) : BR.filter(b => b.side === dir), ord = dir > 0 ? ks : ks.slice().reverse(), tot = ord.reduce((a, k) => a + k.H, 0); let t = -tot / 2; ord.forEach(k => { place(k, dir > 0 ? MMT.x + MMT.w + MM_HG[0] : MMT.x - MM_HG[0], t, dir); t += k.H; }); });
  };
  const visible = () => Object.values(A).filter(vis);
  const anchor = id => { let n = A[id]; while (n && !vis(n)) n = P[n.id]; return n; };
  const color = n => n.depth === 0 ? "var(--ink)" : "var(--mm" + bnum(n.depth === 1 ? n : n.br) + ")";
  const draw = () => {
    layout(); const V = visible(), rels = sel ? MMR.filter(r => r[0] === sel || r[1] === sel) : [], relIds = new Set(rels.flatMap(r => [r[0], r[1]]));
    const S = sel && A[sel], keepLit = S && rels.length ? new Set([sel, ...(S.c || []).map(k => k.id), P[sel] && P[sel].id, ...rels.map(r => anchor(r[0] === sel ? r[1] : r[0]).id)]) : null;
    let L = "", N = "", R = "";
    V.forEach(n => { const p = P[n.id]; if (!p) return; const x1 = n.dir > 0 ? p.x + p.w : p.x, x2 = n.dir > 0 ? n.x : n.x + n.w, mx = (x1 + x2) / 2;
      L += '<path class="mm-l" style="--bc:' + color(n) + ";stroke-width:" + [0, 3.2, 2.2, 1.5][n.depth] + '" d="M' + x1 + " " + p.y + "C" + mx + " " + p.y + " " + mx + " " + n.y + " " + x2 + " " + n.y + '"/>'; });
    (st.all && !sel ? MMR : rels).forEach(r => { const a = anchor(r[0]), b = anchor(r[1]); if (!a || !b || a === b) return;
      const ax = a.x + a.w / 2, ay = a.y, bx = b.x + b.w / 2, by = b.y, mx = (ax + bx) / 2, my = (ay + by) / 2, dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1, off = Math.min(80, len * 0.18), cx = mx - dy / len * off, cy = my + dx / len * off;
      R += '<path class="mm-r' + (sel ? " on" : "") + '" d="M' + ax + " " + ay + "Q" + cx + " " + cy + " " + bx + " " + by + '"/>';
      if (sel && len > 130 && (a.br || a) !== (b.br || b)) R += '<text class="mm-rt" x="' + (mx + cx) / 2 + '" y="' + ((my + cy) / 2 + 4) + '" text-anchor="middle">' + esc(r[2]) + "</text>"; });
    V.forEach(n => { const hid = hidden(n), d = n.depth, kids = n.c ? n.c.length : 0, open = isOpen(n);
      const cls = "mm-n d" + d + (n.id === sel ? " sel" : "") + (keepLit && d >= 2 && !keepLit.has(n.id) ? " dim" : "") + (relIds.has(n.id) && n.id !== sel ? " rel" : "") + (hid ? " hid" : "") + (d === 1 && due(n) ? " due" : "");
      N += '<g class="' + cls + '" data-id="' + n.id + '" style="--bc:' + color(n) + '" transform="translate(' + n.x + "," + (n.y - n.h / 2) + ')" role="button" tabindex="0" aria-label="' + esc(hid ? "Khái niệm bị che, bấm để lật" : n.t) + '">' +
        '<rect width="' + n.w + '" height="' + n.h + '" rx="' + (d === 0 ? 14 : d === 1 ? 10 : 7) + '"/><text x="' + n.w / 2 + '" y="' + (n.h / 2 + (d === 0 ? 6 : 4.5)) + '" text-anchor="middle">' + esc(hid ? "?" : lbl(n)) + "</text>" +
        (kids && d > 0 ? '<g class="mm-tg" data-tg="' + n.id + '" transform="translate(' + (n.dir > 0 ? n.w + 10 : -10) + "," + n.h / 2 + ')"><circle r="9"/><text y="3.8" text-anchor="middle">' + (open ? "−" : kids) + "</text></g>" : "") + "</g>"; });
    vp.innerHTML = '<g class="mm-ls">' + L + "</g>" + R + N; setT(); bar(); panel();
  };
  const bbox = ns => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; ns.forEach(n => { x0 = Math.min(x0, n.x - 20); x1 = Math.max(x1, n.x + n.w + 20); y0 = Math.min(y0, n.y - n.h / 2); y1 = Math.max(y1, n.y + n.h / 2); }); return { x0, y0, x1, y1 }; };
  let anim = 0;
  const go = (t, smooth) => {
    const s = { ...T }, t0 = performance.now(), D = smooth && !RM ? 380 : 0, id = ++anim;
    const step = now => { if (id !== anim) return; const p = D ? Math.min(1, (now - t0) / D) : 1, e = 1 - Math.pow(1 - p, 3); T = { x: s.x + (t.x - s.x) * e, y: s.y + (t.y - s.y) * e, k: s.k + (t.k - s.k) * e }; setT(); if (p < 1) requestAnimationFrame(step); };
    if (D) requestAnimationFrame(step); else { T = t; setT(); }
  };
  const fit = (ns, smooth, maxK) => { const b = bbox(ns), W = map.clientWidth, H = map.clientHeight; if (!W || !H) return; const k = Math.max(0.2, Math.min(maxK || 1.15, Math.min(W / (b.x1 - b.x0), H / (b.y1 - b.y0)) * 0.94)); go({ k, x: W / 2 - (b.x0 + b.x1) / 2 * k, y: H / 2 - (b.y0 + b.y1) / 2 * k }, smooth); };
  const sub = n => { const out = [n]; if (isOpen(n)) n.c.forEach(k => out.push(...sub(k))); return out; };
  const keep = (n, f) => { const sx = n.x * T.k + T.x, sy = n.y * T.k + T.y; f(); layout(); T = { k: T.k, x: sx - n.x * T.k, y: sy - n.y * T.k }; draw(); };
  const select = (id, zoom) => {
    const n = A[id], openUp = x => { for (let p = P[x]; p; p = P[p.id]) st.open[p.id] = 1; };
    openUp(id); MMR.forEach(r => { if (r[0] === id) openUp(r[1]); if (r[1] === id) openUp(r[0]); });
    sel = id; if (hidden(n)) shown[id] = 1; save(); draw();
    if (zoom) { if (n.depth <= 1) fit(sub(n), true, 1.1); else { const W = map.clientWidth, H = map.clientHeight, k = Math.max(T.k, W < 600 ? 0.85 : 1); go({ k, x: W / 2 - (n.x + n.w / 2) * k, y: H / 2 - n.y * k }, true); } }
  };
  const bar = () => {
    const dueB = BR.filter(due);
    $("#mmDue").innerHTML = dueB.length ? '<span class="small">Đến hạn ôn:</span>' + dueB.map(b => '<button type="button" class="mm-chip" style="--bc:' + color(b) + '" data-mmrev="' + b.id + '">' + bnum(b) + " " + esc(b.t) + "</button>").join("")
      : '<span class="small muted">' + (Object.keys(rev).length ? "Chưa nhánh nào đến hạn ôn." : "Chưa ôn nhánh nào: bấm một nhánh rồi chọn \"Ôn nhánh này\".") + "</span>";
    $("#mmRec").checked = !!st.rec; $("#mmAll").checked = !!st.all;
  };
  const panel = () => {
    const el = $("#mmPanel");
    if (!sel) { el.innerHTML = '<p class="muted" style="margin:0">Bấm một khái niệm để xem định nghĩa, lệnh đáng nhớ, các khái niệm liên quan (đường nét đứt trên bản đồ) và bài học kỹ. Bấm một nhánh để phóng to nhánh đó; bấm nền trống để bỏ chọn.</p>'; return; }
    const n = A[sel], b = n.depth === 0 ? null : n.depth === 1 ? n : n.br;
    const rels = MMR.filter(r => r[0] === sel || r[1] === sel), m = MODULES.find(x => x.id === n.l);
    let h = (b ? '<span class="mm-chip" style="--bc:' + color(b) + '">Nhánh ' + bnum(b) + " · " + esc(b.t) + " · " + b.wk + "</span>" : "") + "<h3>" + esc(n.t) + "</h3><p>" + esc(n.d) + "</p>" + (n.k ? lcCode(n.k) : "");
    if (rels.length) h += '<div class="mm-sec"><span class="small muted">Liên quan</span>' + rels.map(r => { const o = r[0] === sel ? r[1] : r[0]; return '<button type="button" class="mm-chip" style="--bc:' + color(A[o]) + '" data-mmsel="' + o + '">' + (r[0] === sel ? "→ " : "← ") + esc(hidden(A[o]) ? "?" : A[o].t) + " <i>" + esc(r[2]) + "</i></button>"; }).join("") + "</div>";
    if (n.c && n.depth > 0) h += '<div class="mm-sec"><span class="small muted">Gồm</span>' + n.c.map(k => '<button type="button" class="mm-chip" style="--bc:' + color(k) + '" data-mmsel="' + k.id + '">' + esc(hidden(k) ? "?" : k.t) + "</button>").join("") + "</div>";
    h += '<div class="mm-sec">' + (m ? '<button class="btn" type="button" data-go="' + m.id + '">Học kỹ: ' + esc(m.n + " " + m.t) + " →</button>" : "");
    if (n.depth === 1) {
      const r = rev[n.id], left = Object.values(A).filter(x => x.depth >= 2 && x.br === n && !shown[x.id]).length;
      if (revB === n.id) h += left ? '<span class="small">Còn ' + left + " khái niệm bị che: tự gọi tên rồi bấm để lật.</span>" : '<span class="small">Đã lật hết. Bạn nhớ được bao nhiêu?</span><button class="btn primary" type="button" data-mmg="1">Nhớ hết</button><button class="btn" type="button" data-mmg="0">Quên vài ý</button>';
      else h += '<button class="btn primary" type="button" data-mmrev="' + n.id + '">Ôn nhánh này</button><span class="small muted">' + (r ? "Ôn lần trước " + new Date(r.t).toLocaleDateString("vi-VN") + "; lần sau " + new Date(r.t + gap(r)).toLocaleDateString("vi-VN") : "Chưa ôn lần nào") + "</span>";
    }
    el.innerHTML = h + "</div>"; lcEnhance(el);
  };
  /* kéo để di chuyển, chụm hai ngón hoặc Ctrl + cuộn để phóng to */
  let drag = null, moved = false; const pts = new Map();
  map.addEventListener("pointerdown", e => { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = false; const v = [...pts.values()]; drag = { x: e.clientX, y: e.clientY, tx: T.x, ty: T.y, k: T.k, d: v.length === 2 ? Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y) : 0 }; });
  map.addEventListener("pointermove", e => {
    if (!drag || !pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2 && drag.d) { const v = [...pts.values()], d = Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y), r = map.getBoundingClientRect(), cx = (v[0].x + v[1].x) / 2 - r.left, cy = (v[0].y + v[1].y) / 2 - r.top, k = Math.max(0.2, Math.min(2.5, drag.k * d / drag.d)); T = { k, x: cx - (cx - drag.tx) * k / drag.k, y: cy - (cy - drag.ty) * k / drag.k }; moved = true; }
    else { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!moved && Math.abs(dx) + Math.abs(dy) > 5) { moved = true; anim++; try { map.setPointerCapture(e.pointerId); } catch (_) {} map.classList.add("pan"); } if (moved) T = { k: T.k, x: drag.tx + dx, y: drag.ty + dy }; }
    setT();
  });
  const up = e => { pts.delete(e.pointerId); if (!pts.size) { drag = null; map.classList.remove("pan"); } else { const v = [...pts.values()][0]; drag = { x: v.x, y: v.y, tx: T.x, ty: T.y, k: T.k, d: 0 }; } };
  map.addEventListener("pointerup", up); map.addEventListener("pointercancel", up);
  map.addEventListener("wheel", e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); anim++; const r = map.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top, k = Math.max(0.2, Math.min(2.5, T.k * Math.exp(-e.deltaY * 0.0022))); T = { k, x: cx - (cx - T.x) * k / T.k, y: cy - (cy - T.y) * k / T.k }; setT(); }, { passive: false });
  const zoomBy = f => { const W = map.clientWidth / 2, H = map.clientHeight / 2, k = Math.max(0.2, Math.min(2.5, T.k * f)); go({ k, x: W - (W - T.x) * k / T.k, y: H - (H - T.y) * k / T.k }, true); };
  map.addEventListener("click", e => {
    if (moved) return;
    const tg = e.target.closest("[data-tg]"); if (tg) { const n = A[tg.dataset.tg]; keep(n, () => { if (st.open[n.id]) delete st.open[n.id]; else st.open[n.id] = 1; save(); }); return; }
    const g = e.target.closest(".mm-n"); if (!g) { if (sel) { sel = null; draw(); } return; }
    const n = A[g.dataset.id];
    if (hidden(n)) { shown[n.id] = 1; sel = n.id; draw(); return; }
    if (n.depth === 1 && !st.open[n.id]) { st.open[n.id] = 1; save(); }
    select(n.id, n.depth <= 1);
  });
  map.addEventListener("keydown", e => { const g = e.target.closest && e.target.closest(".mm-n"); if ((e.key === "Enter" || e.key === " ") && g) { e.preventDefault(); moved = false; g.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
  box.addEventListener("click", e => {
    const t = e.target.closest("[data-mm],[data-mmsel],[data-mmrev],[data-mmg]"); if (!t) return; const d = t.dataset;
    if (d.mmsel) select(d.mmsel, true);
    else if (d.mmrev) { const b = A[d.mmrev]; revB = b.id; st.rec = false; BR.forEach(x => { if (x !== b) delete st.open[x.id]; }); Object.values(A).forEach(x => { if ((x === b || x.br === b) && x.c) st.open[x.id] = 1; }); st.open.root = 1; shown = {}; sel = b.id; save(); draw(); fit(sub(b), true, 1); }
    else if (d.mmg) { const r = rev[revB] || { n: 0 }; rev[revB] = { n: d.mmg === "1" ? r.n + 1 : 0, t: Date.now() }; store.set("mmRev", rev); revB = null; shown = {}; draw(); }
    else if (d.mm === "fit") fit(visible(), true);
    else if (d.mm === "in") zoomBy(1.25); else if (d.mm === "out") zoomBy(0.8);
    else if (d.mm === "open") { Object.values(A).forEach(n => { if (n.c) st.open[n.id] = 1; }); save(); draw(); fit(visible(), true); }
    else if (d.mm === "close") { st.open = { root: 1 }; if (!narrow()) BR.forEach(b => st.open[b.id] = 1); sel = null; revB = null; save(); draw(); fit(visible(), true); }
  });
  $("#mmRec").addEventListener("change", e => { st.rec = e.target.checked; revB = null; shown = {}; save(); draw(); });
  $("#mmAll").addEventListener("change", e => { st.all = e.target.checked; save(); draw(); });
  const q = $("#mmQ");
  $("#mmList").innerHTML = Object.values(A).filter(n => n.depth > 0).map(n => '<option value="' + esc(n.t) + '">').join("");
  q.addEventListener("change", () => { const v = q.value.trim().toLowerCase(); if (!v) return; const n = Object.values(A).find(x => x.t.toLowerCase() === v) || Object.values(A).find(x => x.depth > 0 && x.t.toLowerCase().includes(v)); if (n) { select(n.id, true); q.select(); } });
  draw(); fit(visible(), false);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { draw(); if (!sel) fit(visible(), false); });
  new ResizeObserver(() => { if (!sel) fit(visible(), false); }).observe(map);
  LC_REPLAY.roadmap = () => { draw(); if (!sel) fit(visible(), false); };
}
lcOnce("roadmap", mmInit);
