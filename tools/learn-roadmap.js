/* ---------- 0.2 Lộ trình dạng mindmap ----------
   6 giai đoạn ↔ 6 tuần. Mỗi bài có vài "chốt nhớ" ngắn để ôn bằng cách tự nhớ lại (active recall)
   và lặp lại ngắt quãng: học xong hẹn ôn sau 1 ngày, mỗi lần "Nhớ hết" giãn ra theo RM_GAP, "Quên" quay về 1 ngày.
   Tiến độ dùng chung "learned" với nút "Đã học" cuối mỗi bài; lịch ôn lưu ở store "rmRev". */
const RM_STAGES = [
  { id: "s1", wk: "Tuần 1", t: "Nền móng", goal: "Biết mình thi gì, cluster gồm gì và một Pod ra đời thế nào.",
    ls: ["exam", "ckadcur", "arch", "flow", "linux", "mech", "wire"],
    px: [["CKA · Cluster Architecture", "index.html#bank-arch"]] },
  { id: "s2", wk: "Tuần 2", t: "Workload & ứng dụng", goal: "Đóng gói, chọn loại workload, cấu hình, giữ app sống và cập nhật.",
    ls: ["container", "image", "kinds", "multi", "jobs", "config", "probes", "workloads"],
    px: [["CKA · Workloads & Scheduling", "index.html#bank-work"], ["CKAD · Design and Build", "ckad.html#build"], ["CKAD · Deployment", "ckad.html#deploy"]] },
  { id: "s3", wk: "Tuần 3", t: "Xếp chỗ, tài nguyên & lưu trữ", goal: "Pod chạy ở đâu, được bao nhiêu CPU/RAM, và dữ liệu nằm ở đâu.",
    ls: ["sched", "perf", "scale", "volumes", "pv", "storage"],
    px: [["CKA · Workloads & Scheduling", "index.html#bank-work"], ["CKA · Storage", "index.html#bank-stor"], ["CKAD · Environment & Security", "ckad.html#env"]] },
  { id: "s4", wk: "Tuần 4", t: "Mạng", goal: "Từ gói tin giữa hai Pod tới request từ Internet.",
    ls: ["reqflow", "podnet", "network", "dns", "ingress", "gateway", "netpol"],
    px: [["CKA · Services & Networking", "index.html#bank-net"], ["CKAD · Services & Networking", "ckad.html#net"]] },
  { id: "s5", wk: "Tuần 5", t: "Bảo mật & vận hành cluster", goal: "Ai được làm gì, dựng và nâng cấp cluster, sao lưu etcd, Helm và Kustomize.",
    ls: ["security", "ops", "best", "cases"],
    px: [["CKA · Cluster Architecture", "index.html#bank-arch"], ["CKAD · Environment & Security", "ckad.html#env"]] },
  { id: "s6", wk: "Tuần 6", t: "Gỡ lỗi & về đích", goal: "Gỡ lỗi có phương pháp, gõ nhanh, rồi thi thử trong giờ thật.",
    ls: ["tslogic", "trouble", "connerr", "obs", "yamlref", "commands", "fast", "concepts", "quiz"],
    px: [["CKA · Troubleshooting", "index.html#bank-trouble"], ["CKAD · Observability", "ckad.html#obs"], ["Thi thử CKA: 17 câu, 120 phút", "index.html#bank-mock"], ["Thi thử CKAD: 2 giờ", "ckad.html#mock"]] }
];
const RM_HOOK = {
  exam: ["2 giờ, 15–20 task, đậu 66%", "Mỗi task một host: ssh vào, làm xong thì exit", "Có sẵn k, bash completion, docs kubernetes.io", "Chép/dán: Ctrl+Shift+C / Ctrl+Shift+V"],
  ckadcur: ["CKA: Troubleshooting 30 · Architecture 25 · Networking 20 · Workloads 15 · Storage 10", "CKAD: Environment 25 · Build 20 · Deployment 20 · Networking 20 · Observability 15", "Phần nặng điểm nhất học kỹ nhất"],
  arch: ["kube-apiserver là cửa duy nhất; chỉ nó nói chuyện với etcd", "etcd giữ toàn bộ trạng thái cluster", "scheduler chọn node; controller-manager giữ đúng số lượng", "kubelet + container runtime chạy Pod trên từng node", "Control plane là static Pod: /etc/kubernetes/manifests"],
  flow: ["apply → apiserver: xác thực, admission, ghi etcd", "Deployment → ReplicaSet → Pod (do controller tạo)", "scheduler chỉ ghi nodeName", "kubelet → CRI → containerd → runc", "kubelet báo status ngược về apiserver"],
  linux: ["namespace = thấy gì; cgroup = dùng bao nhiêu", "Pod = các container chung network namespace (pause giữ)", "kubectl không dùng được: crictl ps, crictl logs", "Node lỗi: journalctl -u kubelet"],
  mech: ["Controller lặp: watch → so spec với status → sửa", "spec = muốn gì; status = đang thế nào", "ownerReferences: xóa cha thì con bị dọn", "Label + selector nối các object với nhau"],
  wire: ["Mọi thành phần nói chuyện với apiserver qua TLS", "apiserver gọi kubelet ở 10250 (logs, exec)", "Chứng chỉ ở /etc/kubernetes/pki, hạn 1 năm", "kubeadm certs check-expiration / renew"],
  container: ["Container = tiến trình bị cô lập, không phải máy ảo", "Image = lớp chỉ đọc; container thêm một lớp ghi", "Ghi vào container mất khi container bị tạo lại", "Chung Pod: chung IP và localhost, khác filesystem"],
  image: ["Tag có thể bị ghi đè; digest @sha256 thì không", "Tag :latest hoặc bỏ trống → pull Always", "Registry riêng: imagePullSecrets", "Nâng cấp: kiểm apiVersion bị gỡ"],
  kinds: ["Deployment: app không trạng thái, rolling update", "StatefulSet: tên ổn định, mỗi Pod một PVC", "DaemonSet: mỗi node một Pod (agent, log)", "Job / CronJob: chạy tới khi xong"],
  multi: ["initContainers chạy lần lượt, xong hết app mới chạy", "Sidecar: initContainer có restartPolicy: Always", "Trao đổi file qua emptyDir chung", "Gọi nhau qua localhost"],
  jobs: ["completions · parallelism · backoffLimit · activeDeadlineSeconds", "restartPolicy chỉ Never hoặc OnFailure", "CronJob: 5 trường phút giờ ngày tháng thứ", "concurrencyPolicy: Allow / Forbid / Replace"],
  config: ["ConfigMap: cấu hình; Secret: base64, không phải mã hóa", "env chỉ đọc một lần lúc container khởi động", "Mount thành volume thì tự cập nhật (trừ subPath)", "envFrom nạp cả ConfigMap thành biến"],
  probes: ["startupProbe chạy trước, chặn hai probe kia", "liveness hỏng → kubelet restart container", "readiness hỏng → Pod bị rút khỏi Service", "httpGet · tcpSocket · exec · grpc"],
  workloads: ["k rollout status / history / undo", "maxSurge thêm bao nhiêu, maxUnavailable bớt bao nhiêu", "Recreate: xóa hết rồi tạo, có downtime", "Đổi Pod template → ReplicaSet mới"],
  sched: ["nodeSelector: node phải có label", "nodeAffinity: required (bắt buộc) / preferred (nên)", "Taint đẩy Pod ra; toleration chỉ cho phép vào", "Ép vào node riêng: toleration + nodeSelector"],
  perf: ["requests để xếp chỗ; limits là trần", "Vượt limit RAM → OOMKilled, exit 137", "Vượt limit CPU → bị bóp, không bị giết", "Bị đuổi theo QoS: BestEffort trước, Guaranteed sau cùng"],
  scale: ["HPA cần metrics-server và requests", "ResourceQuota: trần cho cả namespace", "LimitRange: mặc định và min/max cho từng container", "k scale · k autoscale --cpu=50%"],
  reqflow: ["nodePort → targetPort; port chỉ dành cho ClusterIP", "Ingress controller gọi thẳng IP Pod", "conntrack đảo ngược NAT ở chiều về", "404 · 503 · 502 là ba tầng khác nhau"],
  podnet: ["Mỗi Pod một IP, gọi thẳng không NAT", "CNI cấp IP và nối Pod vào mạng", "Khác node: VXLAN (bọc gói) hoặc định tuyến", "Chưa có CNI → node NotReady"],
  network: ["Service = IP ảo + rule kube-proxy trên mọi node", "selector → EndpointSlice → IP Pod", "ClusterIP ⊂ NodePort ⊂ LoadBalancer", "Không có endpoint: kiểm selector và readiness"],
  dns: ["<svc>.<ns>.svc.cluster.local", "ndots:5: tên ngắn được ghép search domain trước", "CoreDNS cấu hình ở ConfigMap coredns", "Sai tên → NXDOMAIN"],
  ingress: ["host + path → Service:port", "Cần Ingress controller và IngressClass", "pathType: Prefix hay Exact", "Secret TLS cùng namespace với Ingress"],
  gateway: ["GatewayClass → Gateway → HTTPRoute", "Hạ tầng giữ Gateway, app giữ Route", "parentRefs gắn Route vào Gateway", "Route khác namespace cần allowedRoutes"],
  netpol: ["Pod bị chọn chỉ nhận traffic được cho phép", "Không có policy nào = mở hết", "from/to: podSelector · namespaceSelector · ipBlock", "Chặn egress thì nhớ mở DNS 53"],
  volumes: ["emptyDir sống và chết cùng Pod", "hostPath gắn thư mục của node (hạn chế dùng)", "configMap · secret · projected để đưa file vào", "volumes ở spec; volumeMounts ở container"],
  pv: ["PVC xin, PV cung cấp, bind một-một", "accessModes: RWO · ROX · RWX · RWOP", "Retain giữ dữ liệu; Delete xóa theo PVC", "PVC Pending: không PV khớp hoặc sai StorageClass"],
  storage: ["StorageClass cấp PV tự động qua CSI", "WaitForFirstConsumer: có Pod mới cấp", "allowVolumeExpansion để nới dung lượng", "Lớp mặc định: annotation is-default-class"],
  security: ["Request đi qua: xác thực → RBAC → admission", "Role/RoleBinding theo namespace; Cluster* cho cả cluster", "k auth can-i <verb> <resource> --as=…", "runAsNonRoot · drop ALL · readOnlyRootFilesystem"],
  ops: ["Nâng cấp từng minor, control plane trước", "upgrade plan → apply → drain → kubelet → uncordon", "etcdctl snapshot save · etcdutl snapshot restore", "HA: 3 control plane + LB trước apiserver"],
  best: ["helm install / upgrade / rollback / uninstall", "kustomize: base + overlay, k apply -k", "Luôn có requests, probe, PDB; tránh :latest", "Đè values bằng -f hoặc --set"],
  cases: ["Flash sale không downtime", "Cluster chung cho nhiều team", "PostgreSQL bằng StatefulSet", "Batch ML trên node GPU", "Nâng cấp cluster mỗi quý", "ingress-nginx → Gateway API"],
  tslogic: ["Tìm mắt xích đầu tiên hỏng", "Đọc: STATUS → events → logs → describe", "Phạm vi: một Pod, một node hay cả cluster", "Đổi một thứ, kiểm lại, rồi mới đổi tiếp"],
  trouble: ["Pending → scheduler: tài nguyên, taint, affinity", "ContainerCreating → volume, secret, mạng", "ImagePullBackOff → tên image, registry", "CrashLoopBackOff → k logs --previous"],
  connerr: ["refused: tới nơi nhưng không ai nghe", "timeout: bị chặn hoặc bị drop", "x509: sai CA, hết hạn hoặc sai tên", "Đọc lỗi trước khi đoán"],
  obs: ["k logs -f · --previous · -c <container>", "k top node/pod cần metrics-server", "k get events --sort-by=.lastTimestamp", "Log của node: journalctl -u kubelet"],
  yamlref: ["Bốn khối: apiVersion · kind · metadata · spec", "Sinh khung: k create … --dry-run=client -o yaml", "Quên field: k explain pod.spec.containers", "Phần tử danh sách bắt đầu bằng dấu -"],
  commands: ["k run · create · expose · set · scale · label", "-o wide · -o yaml · -o jsonpath · --show-labels", "-A mọi namespace; -l lọc theo label"],
  fast: ["export do='--dry-run=client -o yaml'", "Sửa field Pod khóa: k replace --force -f", "Pod tạm: k run t --image=busybox:1.36 --rm -it --restart=Never", "Imperative trước, sửa YAML sau"],
  concepts: ["Quên khái niệm nào thì tra ở đây", "Mỗi khái niệm trỏ về bài dạy chính"],
  quiz: ["Tự kiểm tra sau mỗi chương", "Câu sai → quay lại đúng bài"]
};
const RM_GAP = [1, 3, 7, 14, 30]; // ngày tới lần ôn sau, theo số lần liên tiếp nhớ hết (0 = vừa học xong)
const RM_DAY = 864e5;

function rmInit() {
  const box = $("#rmMap");
  let rev = store.get("rmRev", {}), shown = {};
  const mod = id => MODULES.find(m => m.id === id);
  const focus = () => { const nx = RM_STAGES.flatMap(s => s.ls).find(id => !learned[id]), cur = RM_STAGES.find(s => s.ls.includes(nx)) || RM_STAGES[RM_STAGES.length - 1]; return Object.fromEntries(RM_STAGES.filter(s => s !== cur).map(s => [s.id, 1])); };
  const st = store.get("rm", null) || { open: {}, shut: focus(), recall: false, todo: false };
  const save = () => store.set("rm", st);
  const gap = r => RM_GAP[Math.min(r.n, RM_GAP.length - 1)] * RM_DAY;
  const due = id => { const r = rev[id]; return !!(learned[id] && r && Date.now() - r.t >= gap(r)); };
  const all = RM_STAGES.flatMap(s => s.ls);
  const fmt = t => { const d = Math.round((t - Date.now()) / RM_DAY); return d <= 0 ? "hôm nay" : d === 1 ? "ngày mai" : "sau " + d + " ngày"; };
  const render = () => {
    box.classList.toggle("recall", !!st.recall);
    let ch = 0; all.forEach(id => { if (learned[id] && !rev[id]) { rev[id] = { n: 0, t: Date.now() }; ch = 1; } if (!learned[id] && rev[id]) { delete rev[id]; ch = 1; } }); if (ch) store.set("rmRev", rev);
    const done = all.filter(id => learned[id]).length, dueN = all.filter(due).length;
    const next = all.find(id => !learned[id]);
    $("#rmBar").innerHTML =
      '<div class="rm-stat"><b>' + done + "/" + all.length + '</b><span>bài đã học</span><i style="--p:' + Math.round(done / all.length * 100) + '%"></i></div>' +
      '<div class="rm-stat"><b>' + dueN + '</b><span>bài đến hạn ôn</span></div>' +
      (next ? '<button class="btn primary" type="button" data-rmgo="' + next + '">Học tiếp: ' + esc(mod(next).n + " " + mod(next).t) + " →</button>" : '<span class="rm-fin">Đã học hết. Giữ lịch ôn và thi thử.</span>') +
      (dueN ? '<button class="btn" type="button" data-rma="due">Ôn ' + dueN + " bài đến hạn</button>" : "") +
      '<span class="rm-sp"></span>' +
      '<label class="check"><input type="checkbox" data-rmt="recall"' + (st.recall ? " checked" : "") + '> Chế độ ôn (che chốt nhớ)</label>' +
      '<label class="check"><input type="checkbox" data-rmt="todo"' + (st.todo ? " checked" : "") + "> Ẩn bài đã học</label>" +
      '<button class="btn" type="button" data-rma="all">Toàn cảnh</button><button class="btn" type="button" data-rma="open">Mở hết chốt nhớ</button><button class="btn" type="button" data-rma="close" title="Chỉ mở giai đoạn đang học">Thu gọn</button>';
    const lesson = id => {
      const m = mod(id), h = RM_HOOK[id] || [], open = !!st.open[id], ok = !!learned[id], d = due(id), r = rev[id];
      if (st.todo && ok && !d) return "";
      const revealed = h.filter((_, k) => shown[id + ":" + k]).length;
      const kids = open ? '<ul class="mm-kids">' + h.map((x, k) => {
        const hid = st.recall && !shown[id + ":" + k];
        return '<li><button type="button" class="mm-node mm-hook' + (hid ? " hid" : "") + '" data-rmh="' + id + ":" + k + '"' + (hid ? ' aria-label="Bấm để xem chốt nhớ"' : "") + ">" + (hid ? "? bấm để nhớ lại" : esc(x)) + "</button></li>";
      }).join("") + (st.recall && ok && revealed === h.length && h.length ? '<li><div class="mm-node mm-grade"><span>Bạn nhớ được bao nhiêu?</span><button class="btn" type="button" data-rmg="' + id + ':1">Nhớ hết</button><button class="btn" type="button" data-rmg="' + id + ':0">Quên vài ý</button></div></li>' : "") + "</ul>" : "";
      const badge = d ? '<span class="mm-due">đến hạn ôn</span>' : ok && r ? '<span class="mm-next" title="Nhớ hết ' + r.n + ' lần liên tiếp">ôn ' + fmt(r.t + gap(r)) + "</span>" : "";
      return '<li class="' + (open ? "open" : "") + '"><div class="mm-row"><div class="mm-node mm-ls' + (ok ? " ok" : "") + (d ? " due" : "") + '">' +
        '<button type="button" class="mm-tick" data-rml="' + id + '" aria-pressed="' + ok + '" title="' + (ok ? "Bỏ đánh dấu đã học" : "Đánh dấu đã học") + '">' + (ok ? "✓" : "") + "</button>" +
        '<a href="#' + id + '" data-rmgo="' + id + '"><span class="n">' + m.n + "</span>" + esc(m.t) + "</a>" + badge +
        (h.length ? '<button type="button" class="mm-tg" data-rmo="' + id + '" aria-expanded="' + open + '" title="' + (open ? "Ẩn" : "Hiện") + ' chốt nhớ">' + (open ? "−" : "+" + h.length) + "</button>" : "") +
        "</div>" + kids + "</div></li>";
    };
    $("#rmTree").innerHTML = '<div class="mm-row mm-rootrow"><div class="mm-node mm-root"><b>Master Kubernetes</b><span>CKA · CKAD · v1.37</span><i style="--p:' + Math.round(done / all.length * 100) + '%"></i><small>' + done + "/" + all.length + " bài</small></div><ul class=\"mm-kids\">" +
      RM_STAGES.map((s, si) => {
        const n = s.ls.filter(id => learned[id]).length, shut = !!st.shut[s.id];
        const body = s.ls.map(lesson).join("") + '<li><div class="mm-node mm-px"><span>Luyện</span>' + s.px.map(([t, u]) => '<a href="' + u + '">' + esc(t) + " ↗</a>").join("") + "</div></li>";
        return '<li class="mm-st" style="--c:var(--rm' + (si + 1) + ')"><div class="mm-row"><div class="mm-node mm-stage' + (n === s.ls.length ? " full" : "") + '">' +
          '<button type="button" class="mm-tg" data-rms="' + s.id + '" aria-expanded="' + !shut + '">' + (shut ? "+" : "−") + "</button>" +
          '<span class="mm-wk">' + (si + 1) + " · " + s.wk + "</span><b>" + esc(s.t) + "</b><small>" + esc(s.goal) + '</small><span class="mm-pg"><i style="--p:' + Math.round(n / s.ls.length * 100) + '%"></i>' + n + "/" + s.ls.length + "</span></div>" +
          (shut ? "" : '<ul class="mm-kids">' + body + "</ul>") + "</div></li>";
      }).join("") + "</ul></div>";
  };
  box.addEventListener("click", e => {
    const t = e.target.closest("[data-rmgo],[data-rml],[data-rmo],[data-rms],[data-rmh],[data-rmg],[data-rma]"); if (!t) return;
    const d = t.dataset;
    if (d.rmgo) { e.preventDefault(); show(d.rmgo); return; }
    if (d.rml) { if (learned[d.rml]) delete learned[d.rml]; else learned[d.rml] = 1; store.set("learned", learned); railProg(); }
    else if (d.rmo) { if (st.open[d.rmo]) delete st.open[d.rmo]; else st.open[d.rmo] = 1; save(); }
    else if (d.rms) { if (st.shut[d.rms]) delete st.shut[d.rms]; else st.shut[d.rms] = 1; save(); }
    else if (d.rmh) { if (!st.recall) return; shown[d.rmh] = !shown[d.rmh]; }
    else if (d.rmg) { const [id, g] = d.rmg.split(":"), r = rev[id] || { n: 0 }; rev[id] = { n: g === "1" ? r.n + 1 : 0, t: Date.now() }; store.set("rmRev", rev); (RM_HOOK[id] || []).forEach((_, k) => delete shown[id + ":" + k]); delete st.open[id]; save(); }
    else if (d.rma === "open") { all.forEach(id => st.open[id] = 1); st.shut = {}; save(); }
    else if (d.rma === "close") { st.open = {}; st.shut = focus(); save(); }
    else if (d.rma === "all") { st.open = {}; st.shut = {}; save(); }
    else if (d.rma === "due") { st.recall = true; st.open = {}; st.shut = {}; all.filter(due).forEach(id => st.open[id] = 1); save(); render(); const f = $("#rmTree .mm-ls.due"); if (f) f.scrollIntoView({ block: "center", behavior: RM ? "auto" : "smooth" }); return; }
    render();
  });
  box.addEventListener("change", e => { const k = e.target.dataset.rmt; if (!k) return; st[k] = e.target.checked; if (k === "recall") shown = {}; save(); render(); });
  render();
  LC_REPLAY.roadmap = () => { rev = store.get("rmRev", {}); render(); };
}
lcOnce("roadmap", rmInit);
