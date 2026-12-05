---
title: Deploying Docker Containers on a Server
tags:
  - docker
createTime: 2026/11/18 21:33:27
permalink: /en/blog/jyj92bt5/
---
# Deploying Docker Containers on a Server

This article explains how to deploy containers on a server with Docker Compose and access them through an Nginx reverse proxy and an HTTPS domain.
Memos is used as the deployment example.

## Manual deployment

### 1. Prepare the deployment directory

Use the following general commands, replacing `your-project` with your project name:

```bash
mkdir -p ~/your-project/data
cd ~/your-project
```

For example, with Memos:

```bash
mkdir -p ~/memos/data
cd ~/memos
```

`~/memos` stores the Compose configuration, while `~/memos/data` stores the application data.

### 2. Create the Compose configuration

Create `compose.yaml` in the project directory.

```yaml
services:
  service-name:
    image: image-name:version
    container_name: container-name
    restart: unless-stopped
    ports:
      - "127.0.0.1:HOST_PORT:CONTAINER_PORT"
    volumes:
      - ./data:/container-data-directory
```

For Memos, create `~/memos/compose.yaml`:
# Deploying Docker Containers on a Server

This article explains how to deploy containers on a server with Docker Compose and access them through an Nginx reverse proxy and an HTTPS domain.
Memos is used as the deployment example.

## Manual deployment

### 1. Prepare the deployment directory

Use the following general commands, replacing `your-project` with your project name:

```bash
mkdir -p ~/your-project/data
cd ~/your-project
```

For example, with Memos:

```bash
mkdir -p ~/memos/data
cd ~/memos
```

`~/memos` stores the Compose configuration, while `~/memos/data` stores the application data.

### 2. Create the Compose configuration

Create `compose.yaml` in the project directory.

```yaml
services:
  service-name:
    image: image-name:version
    container_name: container-name
    restart: unless-stopped
    ports:
      - "127.0.0.1:HOST_PORT:CONTAINER_PORT"
    volumes:
      - ./data:/container-data-directory
```

For Memos, create `~/memos/compose.yaml`:

```yaml
services:
  memos:
    image: neosmemo/memos:stable
    container_name: memos
    restart: unless-stopped
    ports:
      - "127.0.0.1:5230:5230"
    volumes:
      - ./data:/var/opt/memos
```

Configuration notes:

- `image`: Specify the container image name and version. You can look them up on [Docker Hub](https://hub.docker.com/).
- `restart`: `unless-stopped` automatically starts the container after Docker or the server restarts. If you stop the container manually, it remains stopped.

### 3. Start the service

Run the following in the directory containing `compose.yaml`:

```bash
docker compose up -d
```

### 4. Configure DNS

Add a record in your domain provider's DNS management panel to point the subdomain to your server's IP address. For example:

| Type | Host | Value |
|---|---|---|
| A | `memos` | Server IPv4 address |

The examples below use `memos.example.com`. **Replace it with your own domain.**

### 5. Configure the Nginx reverse proxy

Replace `your-domain.com` with your domain and `HOST_PORT` with the host port bound in Compose:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:HOST_PORT;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

For Memos, use `memos.example.com` as the domain and `5230` as the host port:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name memos.example.com;

    location / {
        proxy_pass http://127.0.0.1:5230;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Create and enable the configuration file:

```bash
sudo nano /etc/nginx/sites-available/your-domain.conf
sudo ln -s /etc/nginx/sites-available/your-domain.conf /etc/nginx/sites-enabled/your-domain.conf
sudo nginx -t
sudo systemctl reload nginx
```

For the Memos example, use `memos.conf` as the filename:

```bash
sudo nano /etc/nginx/sites-available/memos.conf
sudo ln -s /etc/nginx/sites-available/memos.conf /etc/nginx/sites-enabled/memos.conf
sudo nginx -t
sudo systemctl reload nginx
```

If your system does not have `sites-available` and `sites-enabled` directories, place the configuration file in the directory from which your Nginx installation actually loads configuration files.

### 6. Configure HTTPS

Make sure the domain resolves to the server and that ports 80 and 443 on the server are publicly accessible. After installing Certbot and its Nginx plugin, request a certificate with this general command:

```bash
sudo certbot --nginx -d your-domain.com
```

Memos example:

```bash
sudo certbot --nginx -d memos.example.com
```

Follow the prompts to obtain the certificate, then access the service using its HTTPS domain, for example:

```text
https://memos.example.com
```

### 7. Data and ports

The `volumes` setting in Compose persists container data in a directory on the server. For Memos, the data is stored in `~/memos/data`. Running `docker compose down` removes the container but does not delete this directory.

If Compose binds the port to `127.0.0.1`, the application port is accessible only to Nginx on the same server and is not directly exposed to the public internet. You only need to open the ports used by Nginx, 80 and 443, in the firewall.

When deploying another application, replace `your-domain.com` and `HOST_PORT` in the Nginx configuration with the actual domain and the host port configured in Compose.


## Deployment with Portainer

This section assumes that Portainer is already installed and running on the server.

### Create a stack

After signing in to Portainer:

1. Open **Local**.
2. Click **Stacks**.
3. Click **Add stack**.
4. Enter a stack name in **Name**, for example:

```text
memos
```

### Enter the stack configuration

Enter the Compose configuration in **Web editor**.

General template:

```yaml
services:
  service-name:
    image: image-name:version
    container_name: container-name
    restart: unless-stopped
    ports:
      - "HOST_PORT:CONTAINER_PORT"
    volumes:
      - /server-data-directory:/container-data-directory
```

For example, with Memos:

```yaml
services:
  memos:
    image: neosmemo/memos:stable
    container_name: memos
    restart: unless-stopped
    ports:
      - "5230:5230"
    volumes:
      - /opt/memos/data:/var/opt/memos
```

Create the data directory on the server beforehand:

```bash
sudo mkdir -p /opt/memos/data
```

Configuration notes:

- `image`: Specify the image name and version, which you can find on [Docker Hub](https://hub.docker.com/).
- `restart: unless-stopped`: Automatically start after the server or Docker restarts; remain stopped after a manual stop.
- `ports`: Map a server port to a container port.
- `volumes`: Mount a server directory at the container's data directory to persist data.

### Deploy the stack

After checking the stack name and configuration, click the following button at the bottom of the page:

```text
Deploy the stack
```

After deployment, open:

```text
Local → Stacks → memos
```

You can view the stack and container status there.

You can also open:

```text
Local → Containers → memos
```

View the container logs, restart the container, or stop it.

### Access through an Nginx reverse proxy

If you use an Nginx reverse proxy, point `proxy_pass` to the server port:

```nginx
location / {
    proxy_pass http://127.0.0.1:5230;
    proxy_http_version 1.1;

    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Then access Memos through its domain:

```text
https://memos.example.com
```

To deploy another application with a stack, replace `image`, the port mapping, the server data directory, and the container data directory.
```yaml
services:
  memos:
    image: neosmemo/memos:stable
    container_name: memos
    restart: unless-stopped
    ports:
      - "127.0.0.1:5230:5230"
    volumes:
      - ./data:/var/opt/memos
```

Configuration notes:

- `image`: Specify the container image name and version. You can look them up on [Docker Hub](https://hub.docker.com/).
- `restart`: `unless-stopped` automatically starts the container after Docker or the server restarts. If you stop the container manually, it remains stopped.

### 3. Start the service

Run the following in the directory containing `compose.yaml`:

```bash
docker compose up -d
```

### 4. Configure DNS

Add a record in your domain provider's DNS management panel to point the subdomain to your server's IP address. For example:

| Type | Host | Value |
|---|---|---|
| A | `memos` | Server IPv4 address |

The examples below use `memos.example.com`. **Replace it with your own domain.**

Yes, from section five onward, the general configuration should also come first, followed by a Memos example with the actual domain and port. Section five and the remaining sections of the tutorial can be written as follows:

### 5. Configure the Nginx reverse proxy

Replace `your-domain.com` with your domain and `HOST_PORT` with the host port bound in Compose:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:HOST_PORT;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

For Memos, use `memos.example.com` as the domain and `5230` as the host port:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name memos.example.com;

    location / {
        proxy_pass http://127.0.0.1:5230;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Create and enable the configuration file:

```bash
sudo nano /etc/nginx/sites-available/your-domain.conf
sudo ln -s /etc/nginx/sites-available/your-domain.conf /etc/nginx/sites-enabled/your-domain.conf
sudo nginx -t
sudo systemctl reload nginx
```

For the Memos example, use `memos.conf` as the filename:

```bash
sudo nano /etc/nginx/sites-available/memos.conf
sudo ln -s /etc/nginx/sites-available/memos.conf /etc/nginx/sites-enabled/memos.conf
sudo nginx -t
sudo systemctl reload nginx
```

If your system does not have `sites-available` and `sites-enabled` directories, place the configuration file in the directory from which your Nginx installation actually loads configuration files.

### 6. Configure HTTPS

Make sure the domain resolves to the server and that ports 80 and 443 on the server are publicly accessible. After installing Certbot and its Nginx plugin, request a certificate with this general command:

```bash
sudo certbot --nginx -d your-domain.com
```

Memos example:

```bash
sudo certbot --nginx -d memos.example.com
```

Follow the prompts to obtain the certificate, then access the service using its HTTPS domain, for example:

```text
https://memos.example.com
```

### 7. Data and ports

The `volumes` setting in Compose persists container data in a directory on the server. For Memos, the data is stored in `~/memos/data`. Running `docker compose down` removes the container but does not delete this directory.

If Compose binds the port to `127.0.0.1`, the application port is accessible only to Nginx on the same server and is not directly exposed to the public internet. You only need to open the ports used by Nginx, 80 and 443, in the firewall.

When deploying another application, replace `your-domain.com` and `HOST_PORT` in the Nginx configuration with the actual domain and the host port configured in Compose.


## Deployment with Portainer

This section assumes that Portainer is already installed and running on the server.

### Create a stack

After signing in to Portainer:

1. Open **Local**.
2. Click **Stacks**.
3. Click **Add stack**.
4. Enter a stack name in **Name**, for example:

```text
memos
```

### Enter the stack configuration

Enter the Compose configuration in **Web editor**.

General template:

```yaml
services:
  service-name:
    image: image-name:version
    container_name: container-name
    restart: unless-stopped
    ports:
      - "HOST_PORT:CONTAINER_PORT"
    volumes:
      - /server-data-directory:/container-data-directory
```

For example, with Memos:

```yaml
services:
  memos:
    image: neosmemo/memos:stable
    container_name: memos
    restart: unless-stopped
    ports:
      - "5230:5230"
    volumes:
      - /opt/memos/data:/var/opt/memos
```

Create the data directory on the server beforehand:

```bash
sudo mkdir -p /opt/memos/data
```

Configuration notes:

- `image`: Specify the image name and version, which you can find on [Docker Hub](https://hub.docker.com/).
- `restart: unless-stopped`: Automatically start after the server or Docker restarts; remain stopped after a manual stop.
- `ports`: Map a server port to a container port.
- `volumes`: Mount a server directory at the container's data directory to persist data.

### Deploy the stack

After checking the stack name and configuration, click the following button at the bottom of the page:

```text
Deploy the stack
```

After deployment, open:

```text
Local → Stacks → memos
```

You can view the stack and container status there.

You can also open:

```text
Local → Containers → memos
```

View the container logs, restart the container, or stop it.

### Access through an Nginx reverse proxy

If you use an Nginx reverse proxy, point `proxy_pass` to the server port:

```nginx
location / {
    proxy_pass http://127.0.0.1:5230;
    proxy_http_version 1.1;

    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Then access Memos through its domain:

```text
https://memos.example.com
```

To deploy another application with a stack, replace `image`, the port mapping, the server data directory, and the container data directory.