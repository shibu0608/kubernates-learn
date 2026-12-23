# 🌐 Computer Networking Fundamentals for DevOps

## 📡 Core Concepts

| Term | Meaning |
|---|---|
| **IP Address** | Unique numerical address identifying a device on a network (e.g. `192.168.1.10`) |
| **IPv4** | 32-bit address format (e.g. `192.168.1.1`) — ~4.3 billion addresses |
| **IPv6** | 128-bit address format (e.g. `2001:db8::1`) — designed to replace IPv4 |
| **Subnet** | A logical subdivision of an IP network |
| **Subnet Mask** | Defines which portion of an IP address is the network vs host (e.g. `255.255.255.0`) |
| **CIDR** | Classless Inter-Domain Routing notation, e.g. `192.168.1.0/24` |
| **MAC Address** | Physical hardware address of a network interface (unique per device) |
| **Gateway** | The router/device that connects a local network to other networks (e.g. internet) |
| **DNS** | Domain Name System — translates domain names (google.com) into IP addresses |
| **NAT** | Network Address Translation — maps private IPs to a public IP for internet access |
| **Loopback (localhost)** | `127.0.0.1` — refers to the local machine itself; lets a device act as both client and server for its own services |
| **Private IP ranges** | `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` — not routable on the public internet |
| **Public IP** | Globally routable address, reachable from the internet |
| **Server** | A computer that provides a service/data to other computers over a network on request — e.g. mail server (sends/receives email), web server (responds to HTTP/HTTPS requests), database server |

## 🧱 OSI Model (7 Layers)

**OSI = Open Systems Interconnection Model** — a conceptual framework that standardizes how data travels across a network, broken into 7 layers. Each layer has a specific job and only communicates with the layer directly above/below it. It's mainly a *reference model* for understanding/troubleshooting — real-world networking follows the simpler **TCP/IP model** below, but OSI is the standard way to reason about network issues.

| Layer | Name | What it does | Examples |
|---|---|---|---|
| 7 | **Application**(user interaction layer) | Interface between the network and end-user apps; where actual data (HTTP requests, emails) is generated | HTTP, HTTPS, FTP, DNS, SMTP,UDP(STATELESS CONNEW) |
| 6 | **Presentation** | Formats/translates data — handles encryption, compression, character encoding | SSL/TLS, JPEG, encryption |
| 5 | **Session** | Establishes, manages, and terminates connections (sessions) between two devices | Session tokens, login sessions |
| 4 | **Transport** | Ensures reliable (or fast) end-to-end delivery; breaks data into segments; error checking & flow control | TCP (reliable), UDP (fast) |
| 3 | **Network** | Logical addressing (IP) and routing — picks the best path across networks | IP, ICMP, routers |
| 2 | **Data Link** | Physical addressing (MAC) and node-to-node transfer within the same network; frame-level error detection | MAC addresses, switches, Ethernet, ARP |
| 1 | **Physical** | Actual transmission of raw bits (0s/1s) over cables, radio, or light | Cables, NICs, hubs, Wi-Fi signals |

**Mnemonic (top → bottom):** All People Seem To Need Data Processing
→ Application, Presentation, Session, Transport, Network, Data Link, Physical

**Data flow:**
- **Sending**: data moves down Layer 7 → 1, each layer adding its own header (**encapsulation**) — e.g. Transport wraps into segments, Network wraps into packets (adds IP info), Data Link wraps into frames (adds MAC info), Physical sends as raw bits.
- **Receiving**: data moves up Layer 1 → 7, each layer stripping its header (**decapsulation**) until raw application data is delivered.

**Why it matters for DevOps (troubleshooting by layer):**
- Can't ping at all → Layer 1-3 issue (cabling, IP config, routing)
- Connection refused on a port → Layer 4 issue (firewall, service not listening)
- SSL certificate errors → Layer 6 issue
- App works via `curl` but not browser → likely Layer 7 issue

## 🧩 TCP/IP Model (simplified, 4 layers)

The TCP/IP model is what's actually used in practice (OSI above is the reference model for reasoning about issues). Each layer is explored in depth in the **Layer-by-Layer Deep Dive** section below.

| Layer | Maps to OSI | Protocols |
|---|---|---|
| 4. Application | Application + Presentation + Session (7, 6, 5) | HTTP, HTTPS, FTP, SSH, DNS, SMTP, POP3, IMAP |
| 3. Transport | Transport (4) | TCP, UDP |
| 2. Internet | Network (3) | IP, ICMP |
| 1. Network Access | Data Link + Physical (2, 1) | Ethernet, Wi-Fi |

## 🔬 Layer-by-Layer Deep Dive

### 1️⃣ Application Layer

**Cookies** — a unique string stored in the client's browser. On first visit a cookie is set; on future requests the browser automatically sends that cookie in the request header, letting the server know which user is logged in.

**How email works (SMTP / POP3 / IMAP):**
1. You write an email in Gmail/Outlook.
2. Your client sends it via **SMTP** to your provider's outgoing mail server.
3. That server uses SMTP again to relay it to the recipient's mail server.
4. It sits in the recipient's mailbox on their server.
5. Recipient's client uses **POP3** (downloads & removes) or **IMAP** (syncs, keeps on server) to retrieve/download it.

**DNS (Domain Name System)** — translates human-readable domain names into machine-routable IP addresses so computers can locate and connect to each other over the network.

Resolution chain (recursive lookup):
- **Root Server** → knows where the TLD servers are (.com, .org, .net, etc.)
- **TLD Server** → knows which authoritative DNS server manages a particular domain (google.com)
- **Authoritative DNS Server** → knows the actual IP address of the domain
- Results are cached per the record's TTL to speed up future lookups.

**HTTP / the Web**
- **WWW** = a collection of web pages accessible over the internet using HTTP/HTTPS, identified by URLs, and linked to each other via hyperlinks.
- HTTP uses **TCP** and is **stateless** — the server doesn't store a record of the client between requests (that's what cookies/sessions are for).
- Browser flow: DNS resolves the domain → opens a TCP connection → TLS handshake (if HTTPS) → sends an HTTP GET request → server responds with HTML/CSS/JS → browser renders it.

**HTTP Methods:**

| Method | Purpose | Idempotent? | Has Body? |
|---|---|---|---|
| **GET** | Retrieve/read a resource | ✅ Yes | ❌ No |
| **POST** | Create a new resource / submit data (server decides the ID) | ❌ No | ✅ Yes |
| **PUT** | Update/replace a resource entirely at a known URL (client decides the ID) | ✅ Yes | ✅ Yes |
| **PATCH** | Partially update a resource | ❌ No | ✅ Yes |
| **DELETE** | Remove a resource | ✅ Yes | ❌ Usually no |
| **HEAD** | Like GET but only returns headers, no body | ✅ Yes | ❌ No |
| **OPTIONS** | Asks server what methods/operations are allowed | ✅ Yes | ❌ No |

**Idempotent** = calling it multiple times has the same end result as calling it once.

**POST vs PUT (common confusion):**
- **POST** → `/users` (collection URL, no ID) — server decides the new ID, calling it twice creates 2 records.
- **PUT** → `/users/106` (specific resource URL, ID included) — client decides the exact location, calling it 1x or 10x gives the same end state.

```bash
GET    /users        # list all users
GET    /users/5      # get user with id 5
POST   /users        # create a new user (server assigns id)
PUT    /users/5      # replace user 5 entirely
PATCH  /users/5      # update just one field of user 5
DELETE /users/5      # delete user 5
```

**HTTP Status Codes:**

| Class | Meaning |
|---|---|
| **1xx** | Informational — request received, continuing process |
| **2xx** | Success |
| **3xx** | Redirection |
| **4xx** | Client Error |
| **5xx** | Server Error |

| Code | Name | Meaning |
|---|---|---|
| **200** | OK | Request succeeded |
| **201** | Created | Resource successfully created (after POST/PUT) |
| **204** | No Content | Success, but nothing to return (common after DELETE) |
| **301** | Moved Permanently | Resource permanently moved to a new URL |
| **304** | Not Modified | Cached version is still valid (browser caching) |
| **400** | Bad Request | Malformed request (bad syntax, invalid data) |
| **401** | Unauthorized | Missing/invalid credentials — "I don't know who you are" |
| **403** | Forbidden | Authenticated, but not allowed — "I know you, but you can't do this" |
| **404** | Not Found | Resource doesn't exist |
| **409** | Conflict | Request conflicts with current server state (e.g. duplicate entry) |
| **429** | Too Many Requests | Rate limit exceeded |
| **500** | Internal Server Error | Generic server-side failure (bug, crash) |
| **502** | Bad Gateway | Proxy/gateway got an invalid response from the upstream server |
| **503** | Service Unavailable | Server overloaded or down for maintenance |
| **504** | Gateway Timeout | Upstream server took too long to respond |

**DevOps-relevant:** 502/503/504 in load balancer/Nginx logs usually mean the **backend/upstream** is down or slow — not a client issue. 429 shows up when hitting API rate limits.

**⚠️ 401 naming quirk:** `401` is officially named "Unauthorized" but really means **Unauthenticated** (no/invalid credentials — "who are you?"). `403 Forbidden` is the *actual* authorization failure (valid identity, but no permission — "I know you, but no").

### 2️⃣ Transport Layer

**Role:** takes the raw data handed down from the Application layer and breaks it into **segments**. Attaches port numbers so it knows which application to deliver data to on the receiving end. Also handles **congestion control** and reliability (for TCP).

**Checksum** — a value computed over the data before sending; if the checksum computed at the destination matches the one computed at the source, the data arrived uncorrupted. Sequence numbers and ACKs (used by TCP) work alongside this to confirm data isn't faulty or lost.

**TCP (Transmission Control Protocol):**
- Breaks app data into segments; adds sequence numbers, ACKs, checksums, and port numbers as TCP headers.
- Handles congestion control.
- Takes care of: data that doesn't arrive (retransmission) and maintains the order data needs to be delivered in.

**UDP (User Datagram Protocol):**
- Connectionless — no handshake, faster than TCP.
- Data may or may not be delivered.
- Data may be corrupted/changed.
- Data may arrive out of order.

**TCP vs UDP:**

| TCP | UDP |
|---|---|
| Connection-oriented (handshake) | Connectionless |
| Reliable, ordered delivery | No delivery guarantee |
| Slower (more overhead) | Faster, lightweight |
| Used for: HTTP, SSH, FTP, databases | Used for: DNS, video/voice streaming, DHCP |

**3-way handshake** — how TCP establishes a connection before any data is sent, using the `SYN`/`ACK` flags in the TCP header:

| Step | Message | Meaning |
|---|---|---|
| 1 | SYN (client → server) | "I want to connect. Here's my initial sequence number." |
| 2 | SYN-ACK (server → client) | "I acknowledge your request, and here's my own sequence number — I want to connect too." |
| 3 | ACK (client → server) | "Acknowledged. Connection established." |

It's needed so **both sides agree** a connection is being established, synchronize initial sequence numbers for reliable/ordered delivery, and confirm both directions of communication work before data transfer begins.

### 3️⃣ Network Layer

**Role:** works with **routers** to move packets (carrying the segments from the Transport layer) from source to destination across networks, **hop by hop**.

**Routing table vs. forwarding table:**
- The **routing table** provides the full map of all known routes (built/maintained by the **control plane** — routing protocols like OSPF/BGP).
- The **forwarding table** is a fast, derived copy of the routing table, used for actual per-packet forwarding decisions.

**How a router forwards a packet:**
1. A packet arrives at a router with a destination IP in its header.
2. The router checks its forwarding table to see which known network the destination IP belongs to (**longest prefix match**).
3. If a match is found → forwarding table says "send it out this interface, to this next-hop router."
4. If no match is found → the router uses its **default route** ("gateway of last resort") — usually forwards it toward the internet/ISP.
5. The packet arrives at the next router, which independently repeats the exact same process using its own forwarding table — it has no idea what earlier routers decided, it only knows "where do I send this next?"
6. This repeats hop by hop until the packet reaches a router directly connected to the destination's network, which delivers it to the final device.

#### 🌐 Internet Protocol (IP)

IP is the core protocol of the Network Layer — its job is **addressing and routing**: it defines how devices are identified (IP addresses) and wraps data into packets that carry enough info to get from source to destination across multiple networks.

- **IPv4** → 32 bits
- **IPv6** → 128 bits

**IPv4 Address Structure**

An IPv4 address is 32 bits, written as 4 **octets** (8 bits each) separated by dots — e.g. `192.168.2.30` = `11000000.10101000.00000010.00011110`. Every IP address is logically split into two parts:

```
192.168.2.30 /24
|----------| |
 network id   host id
```

- **Network portion** — identifies which network the device belongs to (same for every device on that LAN).
- **Host portion** — identifies the specific device within that network.
- Where the split happens is decided by the **subnet mask / CIDR prefix** (`/24` = first 24 bits are network, remaining 8 bits are host → 256 addresses, 254 usable).

**Subnet Mask & CIDR**

| Concept | Meaning |
|---|---|
| **Subnet mask** | A 32-bit mask (e.g. `255.255.255.0`) that tells you, bit by bit, which part of the IP is network vs host — `1`s = network, `0`s = host |
| **CIDR notation** | Shorthand for the mask — `/24` means the first 24 bits are the network portion (`255.255.255.0`) |
| **Network address** | The IP with all host bits set to `0` — identifies the network itself, not a usable device (e.g. `192.168.2.0/24`) |
| **Broadcast address** | The IP with all host bits set to `1` — sends to every device on that subnet (e.g. `192.168.2.255`) |
| **Usable host range** | Everything between network and broadcast address (e.g. `192.168.2.1` – `192.168.2.254`) |

**Quick CIDR reference:**

| CIDR | Subnet Mask | # Hosts (usable) |
|---|---|---|
| /8 | 255.0.0.0 | ~16.7 million |
| /16 | 255.255.0.0 | 65,534 |
| /24 | 255.255.255.0 | 254 |
| /30 | 255.255.255.252 | 2 (common for router-to-router links) |

**Subnetting** = taking one large network and splitting it into smaller sub-networks (by "borrowing" bits from the host portion to extend the network portion). Used to segment traffic, improve security, and avoid wasting IPs.

**IPv4 Packet Header (key fields)**

| Field | Purpose |
|---|---|
| **Version** | IPv4 or IPv6 |
| **Source IP** | Sender's address |
| **Destination IP** | Receiver's address |
| **TTL (Time To Live)** | Decremented by every router hop; packet dropped when it hits 0 (prevents infinite routing loops — this is how `traceroute` works) |
| **Protocol** | Tells the receiving host which Transport layer protocol to hand the data to next (6 = TCP, 17 = UDP) |
| **Header checksum** | Detects corruption in the IP header itself (not the payload — that's Transport layer's job) |
| **Fragmentation fields (flags/offset)** | Used if a packet is too large for a network link's MTU and needs to be split into smaller fragments, then reassembled at the destination |

**IPv4 vs IPv6**

| | IPv4 | IPv6 |
|---|---|---|
| **Address size** | 32-bit | 128-bit |
| **Format** | Dotted decimal — `192.168.2.30` | Hex, colon-separated — `2001:db8::1` |
| **Total addresses** | ~4.3 billion | ~340 undecillion (practically unlimited) |
| **Why it exists** | Original standard | Created because IPv4 addresses ran out (explosion of internet-connected devices) |
| **NAT needed?** | Commonly yes (address conservation) | No — every device can have its own public/global address |
| **Header** | More complex, includes checksum | Simplified/streamlined header (faster routing) |
| **Built-in security** | Optional (IPsec add-on) | IPsec support built into the spec |

**IP's relationship with other protocols:**
- **ARP (Address Resolution Protocol)** — IP knows the *destination IP*, but on a local network the Data Link layer needs the *destination MAC address* to actually deliver the frame. ARP resolves IP → MAC on the local segment.
- **ICMP (Internet Control Message Protocol)** — used for diagnostics/error reporting at the Network layer (not for carrying application data). `ping` = ICMP Echo Request/Reply. "Time Exceeded" (TTL hit 0) and "Destination Unreachable" messages are also ICMP.
- **Routing** — IP is what routers actually read (the destination IP in the header) to make forwarding decisions hop-by-hop using the forwarding table.
- **NAT** — rewrites the source/destination IP (and port) in the IP/TCP headers as packets cross a router, letting private IPs share a public IP.

**Key properties of IP:**
- **Connectionless** — IP itself does not establish a session or guarantee delivery; it just does best-effort addressing/routing. Reliability (retransmits, ordering) is handled one layer up by TCP, not IP.
- **Unreliable delivery** — packets can be dropped, duplicated, or arrive out of order; IP doesn't fix this, it just gets a packet as close to the destination as it can, hop by hop.
- **Stateless per-packet routing** — every router treats each packet independently; there's no "connection" tracked at the IP layer itself (that's why routers can just look at forwarding tables per packet).

**Example — full picture:**
```
192.168.2.30/24
        |
        network portion = 192.168.2.0  (first 24 bits)
        host portion     = .30          (last 8 bits)
        broadcast        = 192.168.2.255
        usable hosts     = 192.168.2.1 – 192.168.2.254
```

#### 🧱 Middleboxes, Firewalls & NAT

**Middlebox** — any device sitting in the path between two communicating endpoints that does *more* than plain packet forwarding — it inspects, filters, translates, or redirects traffic. A plain router just reads the destination IP and forwards; a middlebox actively looks inside packets/headers and can modify or block them, which breaks the internet's original "end-to-end" principle (only endpoints are supposed to interpret data — middleboxes interpret it mid-path too).

| Middlebox | What it does |
|---|---|
| **Firewall** | Filters packets in/out based on rules (IP, port, protocol) |
| **NAT device/router** | Rewrites source/destination IP:port as traffic crosses it |
| **Load Balancer** | Distributes/redirects traffic across backend servers |
| **Proxy (forward/reverse)** | Intercepts and relays traffic on behalf of client or server |
| **IDS/IPS** | Inspects traffic for malicious patterns — IDS only alerts, IPS can actively block |
| **WAF** | Inspects HTTP(S) traffic for application-layer attacks (SQLi, XSS) |

**Firewall types (increasing complexity):**

| Type | How it works |
|---|---|
| **Packet-filtering firewall** | Inspects each packet in isolation against static rules (source/dest IP, port, protocol) — no memory of past packets |
| **Stateful firewall** | Tracks the state of active connections (e.g. TCP handshake progress) — only allows return traffic that matches an already-established connection |
| **Proxy / application firewall** | Terminates the connection itself and inspects at the application layer (e.g. HTTP) before deciding whether to forward it |
| **Next-Gen Firewall (NGFW)** | Combines stateful inspection with deep packet inspection, intrusion prevention, and application awareness |

Most firewalls operate at the Network/Transport layer (filtering by IP + port), but application-aware/NGFW firewalls reach up into Layer 7 to inspect actual request content.

**NAT — how the translation actually works, step by step:**
1. A device with a private IP (e.g. `192.168.1.10:51000`) sends a packet toward a public server.
2. The NAT router/gateway rewrites the **source** IP:port to its own public IP:port (e.g. `203.0.113.5:40001`) and records the mapping in a **NAT translation table**.
3. The response comes back addressed to `203.0.113.5:40001`.
4. The NAT router looks up the translation table, rewrites the **destination** back to `192.168.1.10:51000`, and forwards it into the private network.
5. This lets many private devices share a single public IP — each active connection is distinguished by its unique port mapping.

NAT is itself a middlebox: it breaks strict end-to-end IP addressing, since the source IP that actually reaches the destination server isn't the client's real (private) IP.

### 4️⃣ Data Link Layer

**Role:** handles **node-to-node** delivery within the same physical/local network (a single "hop") — takes packets from the Network layer and wraps them into **frames**, adding physical (MAC) addressing so the frame reaches the correct device on the local segment. Also does frame-level error detection.

**MAC Address** — a physical, hardware-burned address (48-bit, e.g. `00:1A:2B:3C:4D:5E`) unique to a network interface (NIC). Unlike IP addresses, MAC addresses aren't hierarchical/routable — they only matter for delivery within the same local network (LAN).

**IP vs MAC — why you need both:**
- **IP address** = logical address, tells you *which network* and *which host* — used for routing across networks (changes as a packet crosses networks/hops).
- **MAC address** = physical address, tells you *which exact device on this local segment* — used for the "last hop" delivery on a LAN (changes at every hop, rewritten by each switch/router boundary).
- Analogy: IP is like a full postal address (routes mail across cities); MAC is like handing a letter directly to a specific person's hand once it's in the right building.

**ARP (Address Resolution Protocol)** — resolves IP → MAC on the local network:
1. Device A knows the destination IP but needs the destination MAC to build a frame.
2. Device A broadcasts an **ARP request**: "Who has IP `X`? Tell me your MAC."
3. The device owning that IP replies with an **ARP reply** containing its MAC address.
4. Device A caches this mapping (ARP cache/table) briefly to avoid repeating the lookup for every packet.

**Switches vs Hubs:**
- **Switch** — reads the destination MAC address in each frame and forwards it *only* out the port connected to that specific device (uses a MAC address table it learns over time).
- **Hub** — has no intelligence; broadcasts every frame out to *all* ports regardless of destination (legacy, causes unnecessary traffic/collisions).

**Framing & error detection:**
- The Data Link layer wraps the Network layer's packet into a **frame**, adding a header (source/destination MAC) and a trailer (**FCS** — Frame Check Sequence, a CRC checksum) to detect if the frame was corrupted in transit on this hop.
- If the FCS check fails, the frame is simply discarded (Data Link layer doesn't retransmit — that's left to higher layers like TCP if needed).

**Ethernet & Wi-Fi** — the two most common Data Link + Physical layer technologies:
- **Ethernet** — wired LAN standard; devices share a switched network using MAC addresses as described above.
- **Wi-Fi (802.11)** — wireless equivalent; adds its own framing/access rules (e.g. CSMA/CA to avoid collisions over a shared radio medium) since multiple devices share the same airwaves.

**Where it fits in the hop-by-hop journey:** every time a packet crosses from one router to the next, the *IP addresses stay the same* but the **MAC addresses are rewritten** at each hop — the Data Link layer only needs to get the frame to the *next* device (router or final host), not all the way to the ultimate destination.

## 🔌 Protocols You Should Know

| Protocol | Port | Purpose |
|---|---|---|
| HTTP | 80 | Unencrypted web traffic |
| HTTPS | 443 | Encrypted web traffic (TLS/SSL) |
| SSH | 22 | Secure remote login/shell |
| FTP | 21 | File transfer (unencrypted) |
| SFTP | 22 | Secure file transfer (over SSH) |
| Telnet | 23 | Unencrypted remote login (legacy, insecure) |
| DNS | 53 | Domain name resolution |
| SMTP | 25 | Sending email |
| POP3 | 110 | Retrieving email (downloads & removes) |
| IMAP | 143 | Retrieving email (syncs, keeps on server) |
| DHCP | 67/68 | Automatically assigns IP addresses |
| NTP | 123 | Network time synchronization |
| LDAP | 389 | Directory services (user/auth lookups) |
| RDP | 3389 | Remote desktop (Windows) |
| MySQL | 3306 | MySQL database connections |
| PostgreSQL | 5432 | PostgreSQL database connections |
| Redis | 6379 | Redis cache connections |
| MongoDB | 27017 | MongoDB database connections |

## ️ Firewalls, Security & Load Balancing

| Term | Meaning |
|---|---|
| **Firewall** | Filters incoming/outgoing traffic based on rules |
| **Security Group** | Cloud-level virtual firewall (AWS/Azure) attached to instances |
| **ACL (Access Control List)** | Rules controlling access to network resources |
| **VPN** | Virtual Private Network — secure encrypted tunnel over a public network |
| **Proxy Server** | Intermediary between client and server (forward proxy) |
| **Reverse Proxy** | Sits in front of servers, forwards client requests to backend (e.g. Nginx, HAProxy) |
| **Load Balancer** | Distributes traffic across multiple servers (e.g. ELB, Nginx, HAProxy) |
| **SSL/TLS** | Protocols that encrypt data in transit |
| **Certificate (SSL cert)** | Digital certificate that verifies identity & enables HTTPS |
| **DDoS** | Distributed Denial of Service attack — floods a server with traffic |
| **Port Scanning** | Technique to discover open ports on a host |
| **WAF** | Web Application Firewall — protects web apps from common exploits |

## 🖧 Network Devices

| Device | Function |
|---|---|
| **Router** | Connects different networks and routes traffic between them |
| **Switch** | Connects devices within the same network (uses MAC addresses) |
| **Hub** | Basic device that broadcasts data to all ports (legacy, rarely used) |
| **Modem** | Converts digital signals to analog (for ISP connections) and back |
| **Access Point** | Provides Wi-Fi connectivity to a wired network |
| **Firewall** | Filters traffic in/out based on security rules — see [Middleboxes, Firewalls & NAT](#-middleboxes-firewalls--nat) above |
| **NAT device/gateway** | Translates private ↔ public IP:port mappings — see [Middleboxes, Firewalls & NAT](#-middleboxes-firewalls--nat) above |

## 🧰 Useful Networking Commands (Linux)

```bash
ping host              # check if a host is reachable
traceroute host           # trace the path packets take to a destination
curl -I url                 # check HTTP headers/response of a URL
nslookup domain                # resolve domain name to IP
dig domain                       # detailed DNS lookup information
telnet ip port                     # check if a specific port is open
nc -zv ip port                       # check if a port is open (netcat)
netstat -tulnp                         # list listening ports and processes
ss -tulnp                                # modern replacement for netstat
ip addr                                    # show IP address / interfaces
ifconfig                                     # show IP address / interfaces (legacy)
route -n                                       # show routing table
ip route                                         # show routing table (modern)
whois domain                                       # get domain registration info
tcpdump -i eth0                                      # capture/inspect network packets
mtr host                                               # combines ping + traceroute (live)
```

## ☁️ DevOps-Specific Networking Concepts

| Term | Meaning |
|---|---|
| **VPC (Virtual Private Cloud)** | Isolated virtual network within a cloud provider (AWS/GCP/Azure) |
| **Subnet (public/private)** | Public subnets have internet access via a gateway; private subnets don't |
| **Internet Gateway** | Allows a VPC to connect to the internet |
| **NAT Gateway** | Lets private subnet resources access the internet without being publicly exposed |
| **Elastic IP** | Static public IP address in cloud environments (AWS) |
| **DNS Records** | `A` (IP), `CNAME` (alias), `MX` (mail), `TXT` (verification/SPF) |
| **CDN** | Content Delivery Network — caches content closer to users (e.g. CloudFront, Cloudflare) |
| **Service Mesh** | Manages service-to-service communication in microservices (e.g. Istio, Linkerd) |
| **Ingress** | Kubernetes object that manages external access to services (usually HTTP/HTTPS) |
| **Container Networking** | How containers communicate — bridge, host, overlay networks (Docker/K8s) |
| **Health Check** | Periodic check by load balancers to verify if a server/service is up |
| **Latency** | Time delay for data to travel from source to destination |
| **Bandwidth** | Maximum data transfer capacity of a network |
| **Throughput** | Actual amount of data successfully transferred over time |

## 🔀 Network Communication Models

| Model | How it works | Examples |
|---|---|---|
| **Client-Server** | Clients send requests to a dedicated, always-on **server** which processes them and sends back responses. Centralized — the server holds the resources/data. | Browsing a website, checking email, using a database |
| **Peer-to-Peer (P2P)** | Every device (**peer**) acts as both client and server — peers connect directly to each other and share resources without needing a central server. Decentralized. | BitTorrent, Blockchain networks, some VPN mesh setups |

**Key differences:**
- **Client-Server**: centralized, easier to manage/secure, but the server is a single point of failure and can bottleneck under heavy load.
- **P2P**: decentralized, more resilient (no single point of failure) and scales well as more peers join, but harder to secure/manage and depends on peers being online.

## 🧠 Common Interview/Concept Questions & Answers

**1. What happens when you type a URL into a browser?**
1. Browser checks cache for DNS record; if not found, does a **DNS lookup** to resolve the domain to an IP address.
2. Browser opens a **TCP connection** to that IP (3-way handshake: SYN → SYN-ACK → ACK).
3. If HTTPS, a **TLS handshake** happens (certificate exchange, key negotiation) to establish an encrypted channel.
4. Browser sends an **HTTP(S) request** (e.g. `GET /`) to the server.
5. Server processes the request and sends back an **HTTP response** (HTML, status code, headers).
6. Browser renders the page, making additional requests for CSS/JS/images as needed.

**2. Difference between forward proxy and reverse proxy**
- **Forward proxy**: sits in front of *clients*, forwarding their requests to the internet on their behalf (hides the client from the server). Used for content filtering, anonymity, bypassing restrictions.
- **Reverse proxy**: sits in front of *servers*, receiving client requests and forwarding them to the appropriate backend server (hides the server from the client). Used for load balancing, SSL termination, caching (e.g. Nginx, HAProxy).

**3. Difference between a Load Balancer and a Reverse Proxy**
- A **reverse proxy** forwards requests to one or more backend servers — its main job is being an intermediary (can also cache, do SSL termination).
- A **load balancer** specifically distributes traffic *across multiple servers* to balance load, improve availability, and enable horizontal scaling. In practice, most load balancers (Nginx, HAProxy, ELB) work as reverse proxies too — the terms overlap, but "load balancer" emphasizes traffic distribution/health-checking.

**4. How does `traceroute` work (TTL expiry)?**
`traceroute` sends packets with increasing **TTL (Time To Live)** values, starting at 1. Each router that receives a packet decrements the TTL; when it hits 0, that router discards the packet and sends back an **ICMP "Time Exceeded"** message. By sending packets with TTL=1, then TTL=2, TTL=3, etc., `traceroute` discovers each hop along the path one at a time until the destination is reached.

**5. Difference between public and private subnets in a VPC**
- **Public subnet**: has a route to an **Internet Gateway**, so resources inside it (with a public/elastic IP) can be directly reached from and can reach the internet.
- **Private subnet**: has no direct route to the internet gateway. Resources here can still reach the internet *outbound* only via a **NAT Gateway** (placed in a public subnet), but cannot be reached directly from the internet — used for databases, internal services, etc.

**6. How does the SSL/TLS handshake establish a secure connection?**
1. **Client Hello**: client sends supported TLS versions/cipher suites.
2. **Server Hello**: server responds with chosen cipher suite and its **SSL certificate** (contains its public key).
3. Client verifies the certificate against trusted Certificate Authorities (CAs).
4. Client generates a **session key**, encrypts it with the server's public key, and sends it over.
5. Server decrypts it with its private key — both sides now share the same session key.
6. All further communication is encrypted using this shared symmetric session key (faster than asymmetric encryption).

**7. What is a 3-way handshake and why is it needed?**
TCP's connection setup process: 
1. Client sends **SYN** (synchronize) — "I want to connect."
2. Server responds **SYN-ACK** — "I acknowledge, and I want to connect too."
3. Client sends **ACK** — "Acknowledged, connection established."

It's needed to ensure **both sides agree** a connection is being established, synchronize initial sequence numbers for reliable/ordered delivery, and confirm both directions of communication work before data transfer begins.

**8. What's the difference between TCP and UDP, and when would you use each?**
TCP is connection-oriented and reliable (retransmits lost packets, ensures order) — used where accuracy matters (HTTP, SSH, file transfer, databases). UDP is connectionless and faster but doesn't guarantee delivery/order — used where speed matters more than perfection (DNS queries, video/voice calls, live streaming, gaming).

**9. What is DNS and how does resolution work (recursive lookup)?**
DNS translates human-readable domain names to IP addresses. A resolver (usually your ISP or a public DNS like 8.8.8.8) queries a chain: **Root server** → **TLD server** (.com, .org) → **Authoritative nameserver** for the domain, which returns the actual IP. Results are cached (per the record's TTL) to speed up future lookups.

**10. What is NAT and why is it used?**
NAT (Network Address Translation) allows multiple devices on a private network (with private IPs like `192.168.x.x`) to share a single public IP address when accessing the internet. The router keeps a translation table mapping internal private IP:port to the public IP:port for each connection. It conserves public IPv4 addresses and adds a layer of obscurity (private devices aren't directly addressable from outside).

## ✅ Is this everything you need to know?

This sheet covers the **core networking foundation** expected of a DevOps engineer, and is enough to comfortably discuss networking basics in interviews and day-to-day work. However, depending on the role/seniority, you may also want to build familiarity with:

- **Kubernetes networking** in depth — Services (ClusterIP/NodePort/LoadBalancer), Ingress controllers, Network Policies, CNI plugins (Calico, Flannel)
- **Cloud-specific networking** — AWS (VPC peering, Transit Gateway, Route Tables, Security Groups vs NACLs), Azure VNets, GCP VPCs
- **Container networking modes** — bridge, host, overlay, macvlan (especially for Docker Swarm/Kubernetes)
- **Monitoring/observability of network traffic** — Prometheus + network exporters, VPC Flow Logs, CloudWatch
- **Zero Trust / mTLS** concepts, especially relevant with service meshes (Istio, Linkerd)
- **BGP basics** if working with on-prem/hybrid cloud networking or multi-region setups

You don't need to master all of these immediately — this document is a strong base; the above are natural next steps as you get more hands-on with cloud/Kubernetes environments.

## 🧭 Full Request Lifecycle (putting it all together)

End-to-end path of a request from your device to a server and back:

```
Your device (private IP)
   → DHCP assigns a private IP to your device
   → DNS resolves domain to IP
   → Router NATs private IP → public IP
   → Request travels to server IP:port (443)
   → Server responds to your public IP
   → Router NAT maps response back to your private IP
   → OS delivers response to the correct app via the port/connection it was made on
```