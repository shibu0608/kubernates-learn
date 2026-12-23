# Docker Practice Exercises — Volume 3 (Oct 4-8, 2026)

**Timeline:** Oct 4-8 (5 days before Nepal break)  
**Difficulty:** Beginner → Intermediate  
**Goal:** Master hands-on Docker before capstone project

---

## **PHASE 1: CONTAINER BASICS (Oct 4-5, 2 days)**

### Exercise 1.1: Run Your First Container
**Objective:** Get comfortable with `docker run` and container lifecycle

```bash
# Task 1: Run a simple nginx container
docker run nginx:latest

# Task 2: Run it in detached mode with a name
docker run -d --name my-nginx nginx:latest

# Task 3: List running containers
docker ps

# Task 4: View logs
docker logs my-nginx

# Task 5: Stop and start it
docker stop my-nginx
docker start my-nginx

# Task 6: Remove the container
docker rm my-nginx
```

✓ **Learning Outcomes:**
- Difference between `docker run` vs `docker start`
- Detached mode (-d) usage
- Container lifecycle: create → run → stop → remove

---

### Exercise 1.2: Port Binding & Access Containers
**Objective:** Map container ports to host

```bash
# Task 1: Run nginx on custom host port
docker run -d -p 8080:80 --name web-server nginx:latest

# Task 2: Access it from your browser
# Open: http://localhost:8080

# Task 3: Map multiple ports
docker run -d -p 3306:3306 -p 33060:33060 --name mysql-db mysql:8.0 \
  -e MYSQL_ROOT_PASSWORD=secret

# Task 4: Check port mappings
docker ps
docker port web-server
```

✓ **Learning Outcomes:**
- HOST_PORT:CONTAINER_PORT syntax
- Access web services from host machine
- Cannot bind same host port to 2 containers

---

### Exercise 1.3: Container Inspection & Debugging
**Objective:** Debug containers like a pro

```bash
# Task 1: View detailed container info
docker inspect web-server
docker inspect web-server | grep -i "IPAddress"

# Task 2: View real-time logs
docker logs -f web-server

# Task 3: Execute commands inside container
docker exec web-server ls -la /var/www/html

# Task 4: Open interactive shell
docker exec -it web-server /bin/bash
  # Inside container:
  apt-get update
  apt-get install curl
  curl localhost:80
  exit

# Task 5: View container resource usage
docker stats
```

✓ **Learning Outcomes:**
- `docker exec -it` for container interaction
- Container file system exploration
- Real-time monitoring with `docker stats`

---

## **PHASE 2: IMAGES & DOCKERFILE (Oct 5-6, 2 days)**

### Exercise 2.1: Understand Image Layers
**Objective:** Learn how Docker images are built

```bash
# Task 1: Pull and inspect an image
docker pull python:3.9-slim
docker images
docker inspect python:3.9-slim

# Task 2: View image history (layers)
docker history python:3.9-slim

# Task 3: Tag an image
docker tag python:3.9-slim my-python:v1.0
docker images

# Task 4: Remove images
docker rmi my-python:v1.0
```

✓ **Learning Outcomes:**
- Each image is made of layers
- Layers are cached for faster rebuilds
- Proper tagging and versioning

---

### Exercise 2.2: Build Your First Dockerfile
**Objective:** Create a custom image

**Create `Dockerfile`:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 3000
CMD ["npm", "start"]
```

**Create `app.js`:**
```javascript
const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Hello from Docker!');
});
server.listen(3000);
```

**Create `package.json`:**
```json
{
  "name": "docker-app",
  "version": "1.0.0",
  "main": "app.js"
}
```

**Build & Run:**
```bash
# Task 1: Build the image
docker build -t my-app:1.0 .

# Task 2: View the build process (layers created)
docker history my-app:1.0

# Task 3: Run the container
docker run -d -p 3000:3000 --name my-app-container my-app:1.0

# Task 4: Access it
curl http://localhost:3000

# Task 5: View logs
docker logs my-app-container

# Task 6: Modify app.js and rebuild
# (Change the response text, rebuild, run new version)
docker build -t my-app:2.0 .
docker run -d -p 3001:3000 --name my-app-v2 my-app:2.0

# Task 7: Compare image sizes
docker images
```

✓ **Learning Outcomes:**
- Dockerfile structure and best practices
- Build context and COPY instruction
- Layer caching for faster rebuilds
- Image versioning

---

### Exercise 2.3: Multi-Stage Dockerfile (Bonus)
**Objective:** Optimize image size

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install

# Runtime stage
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

✓ **Learning Outcome:** Reduce final image size by excluding build dependencies

---

## **PHASE 3: VOLUMES & DATA PERSISTENCE (Oct 6, 1 day)**

### Exercise 3.1: Named Volumes
**Objective:** Persist database data

```bash
# Task 1: Create a named volume
docker volume create my-db-data
docker volume ls
docker volume inspect my-db-data

# Task 2: Run MySQL with volume
docker run -d \
  --name mysql-container \
  -v my-db-data:/var/lib/mysql \
  -e MYSQL_ROOT_PASSWORD=secret \
  -p 3306:3306 \
  mysql:8.0

# Task 3: Wait a few seconds, then verify data
docker logs mysql-container

# Task 4: Stop and remove container
docker stop mysql-container
docker rm mysql-container

# Task 5: Create NEW container with SAME volume
docker run -d \
  --name mysql-restored \
  -v my-db-data:/var/lib/mysql \
  -e MYSQL_ROOT_PASSWORD=secret \
  -p 3306:3306 \
  mysql:8.0

# Task 6: Data persists! Verify with logs
docker logs mysql-restored

# Task 7: Clean up
docker volume rm my-db-data
```

✓ **Learning Outcomes:**
- Volumes survive container deletion
- Reuse volumes with new containers
- Data persistence between restarts

---

### Exercise 3.2: Bind Mounts (Development)
**Objective:** Live edit files in container

**Create local directory:**
```bash
mkdir -p ~/my-app-dev/src
cd ~/my-app-dev
```

**Create `app.js` (same as Exercise 2.2):**
```javascript
const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Hello from Dev!');
});
server.listen(3000);
```

**Create `Dockerfile` (simple Node.js):**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
EXPOSE 3000
CMD ["node", "app.js"]
```

```bash
# Task 1: Build image
docker build -t my-dev-app:1.0 .

# Task 2: Run with bind mount
docker run -d \
  -p 3000:3000 \
  --name dev-container \
  -v ~/my-app-dev/src:/app/src \
  my-dev-app:1.0

# Task 3: Edit app.js on your host machine
# (Change response to "Live Reload Test!")

# Task 4: Restart container
docker restart dev-container

# Task 5: Check changes immediately
curl http://localhost:3000
```

✓ **Learning Outcomes:**
- Bind mounts for development workflows
- Edit host files → changes appear in container
- NOT suitable for production

---

## **PHASE 4: NETWORKS & MULTI-CONTAINER (Oct 7, 1 day)**

### Exercise 4.1: Custom Bridge Network
**Objective:** Connect multiple containers

```bash
# Task 1: Create a custom bridge network
docker network create my-app-network

# Task 2: Run MongoDB on this network
docker run -d \
  --name mongo-db \
  --network my-app-network \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=secret \
  mongo:latest

# Task 3: Run Mongo Express (UI) on same network
docker run -d \
  --name mongo-express \
  --network my-app-network \
  -p 8081:8081 \
  -e ME_CONFIG_MONGODB_ADMINUSERNAME=admin \
  -e ME_CONFIG_MONGODB_ADMINPASSWORD=secret \
  -e ME_CONFIG_MONGODB_URL="mongodb://admin:secret@mongo-db:27017" \
  mongo-express

# Task 4: Access Mongo Express UI
# Open: http://localhost:8081

# Task 5: Create a database/collection via UI

# Task 6: Verify network connectivity
docker exec mongo-express ping mongo-db

# Task 7: Inspect network
docker network inspect my-app-network

# Task 8: Clean up
docker stop mongo-db mongo-express
docker rm mongo-db mongo-express
docker network rm my-app-network
```

✓ **Learning Outcomes:**
- Service discovery by container name (mongo-db resolves to IP)
- Containers on same network can communicate
- Default bridge doesn't support DNS by name

---

### Exercise 4.2: Default Bridge Network (for comparison)
**Objective:** See why custom bridge is better

```bash
# Task 1: Run 2 containers WITHOUT specifying network (uses default bridge)
docker run -d --name app1 nginx:latest
docker run -d --name app2 nginx:latest

# Task 2: Try to ping by name from app1
docker exec app1 ping app2
# ❌ ERROR! Default bridge doesn't support DNS by container name

# Task 3: Get app2's IP address
docker inspect app2 | grep "IPAddress"

# Task 4: Ping by IP (works but brittle)
docker exec app1 ping <app2_ip>
# ✓ Works but IP changes on restart!

# Task 5: Clean up
docker stop app1 app2
docker rm app1 app2
```

✓ **Learning Outcome:** Custom bridge is better for production!

---

## **PHASE 5: DOCKER COMPOSE (Oct 7-8, 2 days)**

### Exercise 5.1: Simple Docker Compose
**Objective:** Run multi-container app with one command

**Create `docker-compose.yml`:**
```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:latest
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: secret
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

  mongo-express:
    image: mongo-express:latest
    environment:
      ME_CONFIG_MONGODB_ADMINUSERNAME: admin
      ME_CONFIG_MONGODB_ADMINPASSWORD: secret
      ME_CONFIG_MONGODB_URL: "mongodb://admin:secret@mongodb:27017"
    ports:
      - "8081:8081"
    depends_on:
      - mongodb

volumes:
  mongo-data:
```

**Run it:**
```bash
# Task 1: Start all services
docker-compose up -d

# Task 2: View running services
docker-compose ps

# Task 3: View logs
docker-compose logs -f

# Task 4: Access Mongo Express
# Open: http://localhost:8081

# Task 5: Create a database via UI

# Task 6: View volumes created
docker volume ls

# Task 7: Stop all services
docker-compose stop

# Task 8: Remove everything
docker-compose down

# Task 9: Remove everything including volumes (data deleted!)
docker-compose down -v
```

✓ **Learning Outcomes:**
- YAML syntax for services, ports, volumes, environment
- `docker-compose up/down` replaces multiple docker run commands
- Automatic network creation
- Service discovery by service name (mongodb, mongo-express)

---

### Exercise 5.2: Node.js + MongoDB via Compose
**Objective:** Full stack application

**Create `app.js`:**
```javascript
const express = require('express');
const mongoose = require('mongoose');
const app = express();

mongoose.connect('mongodb://admin:secret@mongodb:27017/mydb', {
  authSource: 'admin'
});

app.get('/', (req, res) => {
  res.send('Node.js + MongoDB via Docker Compose!');
});

app.listen(3000);
```

**Create `package.json`:**
```json
{
  "name": "node-mongo-app",
  "version": "1.0.0",
  "main": "app.js",
  "dependencies": {
    "express": "^4.18.0",
    "mongoose": "^7.0.0"
  }
}
```

**Create `Dockerfile`:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "app.js"]
```

**Create `docker-compose.yml`:**
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      - mongodb
    environment:
      MONGO_URL: "mongodb://admin:secret@mongodb:27017/mydb"
    networks:
      - app-network

  mongodb:
    image: mongo:latest
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: secret
    volumes:
      - mongo-data:/data/db
    networks:
      - app-network

networks:
  app-network:

volumes:
  mongo-data:
```

**Run it:**
```bash
docker-compose up -d
curl http://localhost:3000
docker-compose logs -f app
docker-compose down
```

✓ **Learning Outcomes:**
- Build custom image as service
- Service-to-service communication
- Custom networks in Compose
- Full stack setup in one file

---

## **PHASE 6: CAPSTONE PROJECT PLANNING (Oct 8)**

### Capstone Tasks (Oct 8-22):

**PART 1: Dockerize a Bash Script (Oct 8-10)**
- Take your disk-space monitor or backup script from Volume 2
- Create a Dockerfile that runs it
- Add cron scheduling inside container
- Test with `docker run` and logs

**PART 2: Multi-Container Application (Oct 11-15)**
- Backend: Node.js/Python API
- Database: MySQL/MongoDB
- Use docker-compose to orchestrate
- Implement volumes for data persistence
- Test inter-container communication

**PART 3: Testing & Cleanup (Oct 16-22)**
- Test after Nepal break
- Write docker-compose documentation
- Practice up/down cycles
- Final Docker test (Oct 19-22)

---

## **Success Criteria**

✅ Can create and manage containers  
✅ Build custom Docker images  
✅ Use volumes for data persistence  
✅ Connect containers with networks  
✅ Write and run docker-compose files  
✅ Debug containers with logs/exec  
✅ Understand port binding and environment variables  

---

**Ready to start? Begin with Exercise 1.1 today (Oct 4)!**
