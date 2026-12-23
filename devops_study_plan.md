# 🗺️ DevOps Study Plan — Aug 2026 → Feb 2027

**Goal:** Interview-ready by end of Jan / mid-Feb 2027, for a mid-level DevOps role (3 YOE, ERP support + frontend/backend + some deployment background, no prior hands-on Docker/CI-CD/Cloud/K8s).

**Workflow per topic:** Watch → Practice commands yourself → Do exercises → Answer interview questions → Build mini-project → Take test → Move on.

**Fixed break:** Nepal trip Oct 9–18, 2026 — no new learning during this window.
 r
---

## ✅ Volume 1 — Linux + Networking (COMPLETE)

Scored 96.25% on final test. No further action needed — treat as revision-only if a topic comes up later.

---

## 🔵 Volume 2 — Git/GitHub + Bash + Automation (Aug 31 – Sep 25, 2026)

### Git & GitHub ✅ Video complete (watched Nikhil's Git & GitHub video instead of Kunal Kushwaha's — same topics covered)
**Video:** Kunal Kushwaha — *Complete Git & GitHub Tutorial*
🔗 https://www.youtube.com/watch?v=apGV9Kg7ics

| Speed-run (you already know this) | Watch fully + practice deeply |
|---|---|
| Git vs GitHub, repo/working tree/staging area | ✅ Branching (branch/switch/checkout) |
| `init`, `clone`, `status`, `add`, `commit`, `log`, `diff` | ✅ Merge + conflict resolution |
| `.gitignore` | ✅ Rebase vs merge |
| Basic `push`/`pull`/`fetch` | ✅ Cherry-pick, stash |
| | ✅ `reset` (soft/mixed/hard) vs `revert` |
| | ✅ Tags, `reflog` |
| | ✅ GitHub PR workflow, fork/upstream — SSH auth still pending |

**Notes reference:** full revision notes with all commands + corrections live in [git_learn/a.md](git_learn/a.md).

**Next up:** SSH auth setup, then hands-on practice of the command list below before the Sep 11 test checkpoint.

**Commands to practice (write these yourself, don't just watch):**
```bash
git init / git clone <url>
git status / git add / git commit -m ""
git log --oneline --graph
git branch / git switch <name> / git checkout -b <name>
git merge <branch>
git rebase <branch>
git cherry-pick <commit-hash>
git stash / git stash pop
git reset --soft|--mixed|--hard <commit>
git revert <commit>
git tag <name>
git reflog
git remote add origin <url>
git push / git pull / git fetch
```

**SSH auth setup (do this once, on this machine):**
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
cat ~/.ssh/id_ed25519.pub        # paste into GitHub → Settings → SSH and GPG keys
ssh -T git@github.com               # test the connection
git remote set-url origin git@github.com:username/repo-name.git   # switch an existing repo from HTTPS to SSH
```

**Test checkpoint (target: Sep 11, 2026):** ~15–20 Qs + 4 practicals (resolve conflict, rebase, cherry-pick, reflog recovery).

### Bash / Shell Scripting
**Video:** TechWorld with Nana — search YouTube for *"Bash Scripting Tutorial"* or *"Shell Scripting for DevOps"* on the TechWorld with Nana channel.

**Topics + commands to learn:**
```bash
#!/bin/bash                  # shebang
name=$1; echo $0 $1 $2 $@ $# $?   # variables, positional args, special vars
read -p "Enter name: " name       # user input

if [ "$x" -gt 5 ]; then ... fi    # conditionals
case $1 in start) ;; stop) ;; esac

for f in *.log; do ...; done      # loops
while read line; do ...; done < file.txt

function my_func() { ...; }       # functions
exit 0 / exit 1                   # exit codes
set -e / set -u / trap 'cmd' ERR  # error handling

grep "pattern" file
sed -n '5p' file / sed -i 's/a/b/g' file
awk '{print $1}' file / awk -F',' '{print $2}' file
cut -c1-5 file / sort file | uniq / wc -l file / xargs
command > out.txt / command >> out.txt / command 2>&1
crontab -e                        # cron scheduling
```

**Skip:** advanced associative arrays, complex regex, heavy `awk` programming.

### Automation Mini-Projects (build all of these)
- Disk-space monitoring script (alert if usage > threshold)
- Service/health-check script (curl/ping a service, log result)
- Log analyzer (grep/awk error counts from a log file)
- Backup script (tar with timestamp)
- Schedule one via `cron`
- Combine Git + Bash: push everything to a GitHub repo with proper branches/PRs/README

**Final Test (target: Sep 25, 2026):** ~30 Qs + 5 practical tasks.

---

## ✅ Volume 3 — Docker (COMPLETE Oct 20, 2026)

**Video:** TechWorld with Nana — search *"Docker Tutorial for Beginners [FULL COURSE]"*

**Must know:** images vs containers, Dockerfile, layers/caching, volumes, networking modes, `docker-compose`, multi-stage builds, container lifecycle, env vars/secrets basics.
**Skip:** Docker Swarm.

**Commands to practice:**
```bash
docker build -t myapp .
docker run -d -p 8080:80 --name c1 myapp
docker ps / docker ps -a
docker logs -f c1
docker exec -it c1 /bin/bash
docker stop c1 / docker rm c1
docker images / docker rmi <image>
docker volume create myvol / docker volume ls
docker network create mynet
docker-compose up -d / docker-compose down
docker system prune
```

**Project completed Oct 20:** Dockerized the disk-space monitor and ran the Node.js + MongoDB API with Compose. Verified the API starts, MongoDB becomes healthy, and task data persists after taking the stack down and bringing it back up.

**Docker checkpoint:** 6/8. Review service-name DNS in Compose and exact environment-variable names (case-sensitive).

---

## 🔁 Volume 4 — CI/CD (Oct 23 – Nov 22, 2026)

**Video:** TechWorld with Nana — search *"GitHub Actions Tutorial"* (primary) + a short concepts-only pass on Jenkins (search *"Jenkins Tutorial for Beginners"* — watch only pipeline/stages/agents sections, skip deep plugin config).

**Must know:** pipeline stages, triggers, secrets management, build→test→deploy flow, artifact handling, **rollback strategies, blue-green/canary deploys** (mid-level must-know).

**Concepts/config to practice (no shell commands here — it's YAML config):**
```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build Docker image
        run: docker build -t myapp .
      - name: Run tests
        run: ./run_tests.sh
      - name: Push to registry
        run: docker push myapp
```

**Project:** GitHub Actions pipeline that builds/tests your Volume 3 Docker image and pushes it to a registry (Docker Hub or GHCR).

**Test checkpoint (target: Nov 22, 2026).**

---

## ☸️ Volume 5 — Kubernetes (Nov 23 – Dec 13, 2026)

**Video:** TechWorld with Nana — search *"Kubernetes Tutorial for Beginners [FULL COURSE]"*

**Setup:** Run a local cluster with kind, minikube, or Docker Desktop's built-in Kubernetes. No AWS needed here — managed EKS comes in Volume 6.

**Must know:** pods, deployments, services, ConfigMaps/Secrets, namespaces, `kubectl` troubleshooting, **liveness/readiness probes, resource limits** (mid-level must-know).
**Good to know:** Ingress, basic Helm.
**Skip:** CKA-level deep networking/CNI internals.

**Commands to practice:**
```bash
kubectl get pods / kubectl get svc / kubectl get deployments
kubectl describe pod <name>
kubectl logs <pod> / kubectl exec -it <pod> -- /bin/bash
kubectl apply -f deployment.yaml
kubectl delete -f deployment.yaml
kubectl scale deployment <name> --replicas=3
kubectl rollout status deployment <name>
kubectl rollout undo deployment <name>
kubectl create configmap / kubectl create secret
```

**Project:** Deploy the Volume 3 Docker image to the local cluster, then point the Volume 4 pipeline's deploy step at it.

**Test checkpoint (target: Dec 13, 2026).**

---

## ☁️ Volume 6 — AWS / Cloud (Dec 14, 2026 – Jan 3, 2027)

**Resource:** AWS Skill Builder — free *"Cloud Practitioner Essentials"* course (official AWS training): https://skillbuilder.aws/

**Must know:** EC2, S3, IAM (roles/policies + least-privilege reasoning), VPC basics (subnets, security groups), ELB, RDS basics, CloudWatch, **EKS basics** (managed control plane vs node groups; deploy the Volume 5 app to EKS).
**Cert note:** Cloud Practitioner exam is optional — only pursue if ahead of schedule, don't plan for it by default.

**AWS CLI commands to practice:**
```bash
aws configure
aws s3 ls / aws s3 cp file s3://bucket/
aws ec2 describe-instances
aws ec2 start-instances --instance-ids <id>
aws iam list-users / aws iam list-roles
aws logs describe-log-groups
aws eks update-kubeconfig --name <cluster>
```

**Test checkpoint (target: Jan 3, 2027).**

---

## 🏗️ Volume 7 — Terraform / IaC (Jan 4 – Jan 17, 2027)

**Video:** TechWorld with Nana — search *"Terraform Tutorial for Beginners [FULL COURSE]"*

**Must know:** providers, resources, state file, `plan`/`apply`/`destroy`, variables/outputs, modules basics.

**Commands to practice:**
```bash
terraform init
terraform plan
terraform apply
terraform destroy
terraform validate
terraform fmt
terraform state list
```

**Project:** Provision the Volume 6 EC2/S3 setup via Terraform instead of the console.

**Test checkpoint (target: Jan 17, 2027).**

---

## 📊 Volume 8 — Monitoring / Observability (Jan 18 – Jan 24, 2027)

**Video:** TechWorld with Nana — search *"Prometheus Monitoring Tutorial"* + *"Grafana Tutorial for Beginners"*

**Must know:** metrics vs logs vs traces, basic PromQL, Grafana dashboards, alerting concepts.
**Good to know:** basic ELK/EFK stack awareness.

**Concepts/commands to practice:**
```promql
up
rate(http_requests_total[5m])
node_memory_MemAvailable_bytes
```
- Set up a Prometheus scrape target + Grafana dashboard for a sample app/container.

**Test checkpoint (target: Jan 24, 2027).**

---

## 🎯 Capstone Project (Jan 25 – Feb 3, 2027)

One repo tying everything together:
App → **Docker**ized → **CI/CD** pipeline (GitHub Actions) → infra via **Terraform** → deployed to **Kubernetes** → monitored via **Prometheus/Grafana**.

This becomes your #1 resume/portfolio piece.

---

## 📁 GitHub Portfolio Projects (consolidated list)

These are the projects already built into the plan above — turn each into its own repo (or folders in one monorepo) as you complete each volume. Recruiters/interviewers will look at these directly.

| # | Project | Volume | What it demonstrates |
|---|---|---|---|
| 1 | **Bash Automation Toolkit** — disk-space monitor, health-check script, log analyzer, backup script, one scheduled via cron | 2 | Scripting, automation, cron, error handling |
| 2 | **Dockerized App + Compose Stack** — your Bash toolkit containerized + a multi-container app (app + DB) via `docker-compose` | 3 | Dockerfile authoring, multi-stage builds, container networking/volumes |
| 3 | **CI/CD Pipeline (GitHub Actions)** — builds/tests the Docker image from Project 2, pushes to Docker Hub/GHCR | 4 | Pipeline design, secrets management, build→test→deploy |
| 4 | **AWS Infra (console-built first)** — EC2 + S3 + IAM + VPC + security groups for a small app | 6 | Cloud fundamentals, IAM least-privilege |
| 5 | **Terraform IaC** — re-provision Project 4's AWS setup as code (`plan`/`apply`/`destroy`, modules) | 7 | Infrastructure as Code, state management |
| 6 | **Kubernetes Deployment** — deploy the Project 2/3 app to K8s with Deployments, Services, ConfigMaps/Secrets, probes | 5 | Container orchestration, resilience config |
| 7 | **Monitoring Stack** — Prometheus scraping + Grafana dashboard + alerting for the K8s app | 8 | Observability, PromQL, alerting |
| 8 | **⭐ Capstone: End-to-End DevOps Pipeline** — one repo tying 1–7 together: app → Docker → CI/CD → Terraform → K8s → monitoring | Capstone | Full pipeline ownership — your #1 portfolio piece |

**Repo hygiene tips for each:** meaningful commit history (not one giant commit), a clear README (what it does, how to run it, architecture diagram if possible), `.gitignore` per stack, and a short "what I learned / challenges faced" section — interviewers read these.

---

## 🎤 Resume + Interview Prep (Feb 4 – Feb 13, 2027)

- Polish all Volume 2–8 repos, pin the capstone, write clear READMEs.
- Troubleshooting scenario practice per volume (ping/curl style drills, "pod stuck in CrashLoopBackOff," "pipeline failing at deploy stage," etc.).
- Mid-level system design rounds: "design CI/CD with rollback," "design monitoring/alerting for a production incident," "design zero-downtime deploy for a 3-tier app."
- STAR-method stories from your ERP support background (incident → root cause → fix → prevention).
- Mock interviews.

---

## 📅 Full Timeline Summary

| Volume | Dates |
|---|---|
| 1 — Linux + Networking | ✅ Complete |
| 2 — Git/Bash/Automation | Aug 31 – Sep 25, 2026 |
| 🌴 Nepal (no learning) | Oct 9 – 18, 2026 |
| 3 — Docker | ✅ Complete Oct 20, 2026 |
| 4 — CI/CD | Oct 23 – Nov 22, 2026 |
| 5 — Kubernetes (local) | Nov 23 – Dec 13, 2026 |
| 6 — AWS/Cloud (incl. EKS) | Dec 14, 2026 – Jan 3, 2027 |
| 7 — Terraform | Jan 4 – Jan 17, 2027 |
| 8 — Monitoring | Jan 18 – 24, 2027 |
| Capstone Project | Jan 25 – Feb 3, 2027 |
| Resume + Interview Prep | Feb 4 – Feb 13, 2027 |
