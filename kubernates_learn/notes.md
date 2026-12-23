open source container orchestration tool(made by google)

features K8s offer
1.high availability or no downtime-it could switch to other container if one container doesnt pass teh health check
2.scalability or high perfornmace-it has ability to increase the containers if there are high cpu usage and will lessens once the usge is less
3.disaster recovery-backup and restore

kubernates components
1.Pod-A Pod is the smallest and simplest unit in Kubernetes that wraps and runs your container(s).
usually one app per pod
each pod gets its own privatte ip addr it got changed if the node creashed and it creates a replica of that node again on restarting

Why Pod instead of Container?
A Pod is an abstraction wrapper that allows Kubernetes to:

Run multiple helper containers (like log forwarders or proxies) together sharing localhost, shared storage, and the same Node.
Keep a single stable IP and network identity even if a container inside crashes and restarts.
Decouple from Docker so K8s can run any container runtime (Docker, containerd, CRI-O)

Service- 
Inside the same Pod: Containers talk via localhost:<port> (no Service, no separate IPs).
Between different Pods: Pods talk through a Service via its DNS name (e.g., http://backend-service:5000), not raw Pod IPs.
lifecycle of pod and network are not interconnected 

Component	Scope	Typical Protocol	Can Internet Access It?	Real-World Example
Internal Service (ClusterIP)	Cluster-only	TCP / HTTP	❌ No	Database, internal backend APIs
External Service (LoadBalancer/NodePort)	Outside 
→
→ Cluster	Layer 4 (IP/Port)	✅ Yes	Quick testing or exposing non-HTTP services
Ingress	Outside 
→
→ Multiple Services	Layer 7 (HTTP / HTTPS)	✅ Yes	Public websites (https://domain.com/api) with routing & SSL

Pod components are ephemral that means it can easily die and they contain their own ip's so it can easiy loss their ip and 


Ingress workflow

Internet User (https://myapp.com)
            │
            ▼
┌──────────────────────────────────────────────┐
│  Ingress Controller (Single LoadBalancer/IP) │
│  - Handles HTTPS / SSL certificate           │
└───────────────┬──────────────────────────────┘
                │
     ┌──────────┼──────────┐
     │ /        │ /api     │ /auth
     ▼          ▼          ▼
[Frontend]  [Backend]   [Auth]
(Internal ClusterIP Services)

 What Ingress actually does (Load Balancing)
Ingress only directs and spreads existing incoming traffic.

If you currently have 3 Backend Pods running, Ingress (via the Backend Service) sends:
Request 1 
→
→ Pod 1
Request 2 
→
→ Pod 2
Request 3 
→
→ Pod 3
Request 4 
→
→ Pod 1 ... and so on.
It distributes the load evenly. It does not create or destroy pods.
2. Who actually tells the Deployment to increase the pods?
That is the job of HPA (Horizontal Pod Autoscaler) and the Metrics Server, NOT Ingress or DNS!

Configmap and secret

ConfigMap: Handles all your plain application settings — port numbers, target environments (dev, stage, prod), log levels, API endpoint URLs, or mounting entire configuration files.
Secret: Handles all your confidential credentials needed at runtime — database passwords, private API tokens, TLS certificates, and SSH keys.

apiVersion: v1
kind: Pod
metadata:
  name: my-app
spec:
  containers:
  - name: app
    image: my-app:v1
    envFrom:
    - configMapRef:
        name: app-config   # <--- points to ConfigMap
    - secretRef:
        name: app-secrets  # <--- points to Secret

The Pod definition remains identical.
The ConfigMap (app-config) has dev values in Dev, and prod values in Prod.
The Secret (app-secrets) has dev passwords in Dev, and prod passwords in Prod.

Volumes

If a container crashes and restarts inside the same pod, Kubernetes preserves container files on the host node temporarily.
But if the Pod dies, gets deleted, rescheduled, or upgraded, any data written inside that Pod is gone forever.
To save data permanently (like database records, user uploads, logs), you must attach a persistent volume—just like plugging an external hard drive into a computer.

In Kubernetes, this persistent system consists of:

PersistentVolume (PV): The actual physical or cloud storage disk (AWS EBS, Google Persistent Disk, Azure Disk, NFS, etc.).
PersistentVolumeClaim (PVC): A request/ticket by your Pod saying "I need a 10GB hard drive". Kubernetes binds the PVC to a PV and plugs it into your Pod.
When the Pod dies and a new Pod starts up, it simply reconnects to that same PVC/PV, and all the data is still there.

Dockerfile VOLUME: Like putting a sticky note on a cardboard box saying "keep files here"; it only works on the single local machine that opened the box.
Kubernetes PersistentVolume (PV/PVC): Like a real portable external hard drive (or cloud drive) that Kubernetes can detach from one broken machine and plug into a healthy new machine anytime your Pod moves.

Developer                       Kubernetes Control Plane                Cloud / Infrastructure
---------                       ------------------------                ----------------------
Writes PVC                      Sees PVC request
("I need 10GB SSD")   ----->   Asks StorageClass / CSI Driver  ----->  Calls AWS / GCP / Azure
                                                                       Creates real 10GB disk
                                                                                 |
Pod gets the volume   <-----   Binds PV to PVC          <-----  Returns new PV with real disk

PVC (Developer): Doesn't care which physical disk it is. Just asks: "Give me 10GB".
PV (Kubernetes Object): Knows the exact real-world storage details (Disk ID, NFS server IP, folder path).
StorageClass (The Middleman): Listens for PVCs and automatically orders the real storage from the cloud or SAN to create the PV on the fly.

Deployment and stateful set

Deployment
Manages stateless apps (web servers, APIs) that can be replaced freely.
Keeps the desired number of identical Pods running (ReplicaSet underneath) and handles rolling updates and rollbacks.
Pods are interchangeable: random names (my-app-7d9f8c-xk2lp), no fixed identity, and any Pod can be deleted or replaced.
Storage is usually shared or not needed; data written inside a Pod is lost when it is replaced.

StatefulSet
Manages stateful apps (databases, Kafka, Zookeeper) that need stable identity and storage.
Pods get ordered, stable names (db-0, db-1, db-2) that stay the same after a restart.
Each Pod gets its own PVC through volumeClaimTemplates, so data stays attached to the same Pod identity.
Pods start and stop in order (db-0 first, then db-1), and scaling down removes the highest ordinal first.
Pods reach each other through a headless Service via stable DNS names (db-0.db-headless.default.svc.cluster.local).

Deployment vs StatefulSet
Deployment: random Pod names, shared or no storage, any Pod can serve any request.
StatefulSet: fixed Pod names, per-Pod storage, ordered startup and shutdown, each Pod has a unique identity.

Example (StatefulSet with a headless Service):

apiVersion: v1
kind: Service
metadata:
  name: db-headless
spec:
  clusterIP: None
  selector:
    app: db
  ports:
  - port: 5432
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: db
spec:
  serviceName: db-headless
  replicas: 3
  selector:
    matchLabels:
      app: db
  template:
    metadata:
      labels:
        app: db
    spec:
      containers:
      - name: postgres
        image: postgres:16
        ports:
        - containerPort: 5432
        volumeMounts:
        - name: data
          mountPath: /var/lib/postgresql/data
  volumeClaimTemplates:
  - metadata:
      name: data
    spec:
      accessModes: ["ReadWriteOnce"]
      resources:
        requests:
          storage: 10Gi

          many teams run databases outside Kubernetes on managed services like RDS, Cloud SQL, or Azure Database. The managed provider handles backups, failover, and upgrades.

          Summary-
          pod->abstraction of containers
          service->communications b/w pods 
          ingress->route traffic into cluster
          configMap and secret->for external configurations
          volumes->data persistent
          statefulset and deployments->to clone the pod with stateless and stateful applications