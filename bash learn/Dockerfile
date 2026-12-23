FROM ubuntu:24.04
RUN apt-get update && apt-get install -y --no-install-recommends bash coreutils gawk \
    && rm -rf /var/lib/apt/lists/*
COPY disk_space_monitor.sh /usr/local/bin/disk_space_monitor.sh
ENTRYPOINT ["bash", "/usr/local/bin/disk_space_monitor.sh"]