# 🐧 Linux Fundamentals Cheat Sheet

## 📂 Basic Navigation & Info

| Command | Description |
|---|---|
| `pwd` | Present working directory |
| `whoami` | Shows who the current logged-in user is |
| `date` | Shows the current date and time |
| `date +%D` | Shows only the date (MM/DD/YY) |
| `date +%H:%M:%S` | Shows only hour:minute:second |
| `hostname` | Shows the hostname of the machine |

## 📁 Files & Directories

```bash
ls              # show files and directories in a location
ls -lt          # show files/folders in expanded (long) format, newest first
ls -ltr         # same as above but reversed (oldest first)
ls -lh          # long format with human-readable file sizes
ls a*           # find all files starting with "a"
```

```bash
cat filename            # read the content of a file
cat fileA fileB          # concatenate/display content of fileA then fileB
less filename            # scroll through a file; press / then keyword to search
                          # Shift+G moves to the last line
                          # ?keyword searches backward, N moves to next match
touch filename            # create an empty file in linux
touch a{1..10}             # create files a1, a2 ... a10
rm filename               # remove a file
mkdir dirname             # create a directory
rm -r dirname / rmdir     # remove a directory (rm -r for non-empty, rmdir for empty)
```

> ⚠️ **Note:** `rm -rf` is destructive and permanent — it force-deletes recursively without prompting. Use with caution!

```bash
vi filename       # create and edit a file (Vi/Vim editor)
nano filename       # simpler, more user-friendly editor than vi
```

## 🧭 Moving Around

```bash
cd foldername    # move into a folder
cd ../..          # move two folders back in a single step
cd /               # go to root directory
cd  or  cd ~       # go to home directory of the current user
```
Paths can be **absolute** (full path from `/`) or **relative** (based on current location).

```bash
cp ../new.txt .        # copy new.txt from the parent path into the current path
mv filename newpath     # move a file to a new location
mv filename newname     # rename a file (mv is also used for renaming — no separate command)
```

## 👀 Viewing Parts of Files

```bash
head -5 filename    # show first 5 lines
tail -5 filename     # show last 5 lines
tail -f filename      # follow a file live as it grows (e.g. log files)
wc -l filename         # count number of lines in a file
```

## 🔃 Sorting & Comparing

```bash
sort filename          # sort content of file
sort -r filename         # sort in reverse order
sort filename | uniq     # find unique lines
shuf filename              # shuffle the contents of a file
cmp fileA fileB              # compare 2 files byte by byte
diff fileA fileB              # show the differences between 2 files
```

`|` (**pipe**) is used to send the output of one command as input to another (chaining commands together), not "running two commands in parallel."

## ✂️ Splitting, Searching & Finding

```bash
split -l 4 filename                 # split a single file into multiple files, 4 lines each
grep "word" file                      # search for a word and display matching lines
egrep "word1|word2" file                # search for multiple words (same as grep -E)
find ./ -name filename                    # find a file in the current path
find ./ -name "new234*"                    # find all files starting with new234
locate filename                             # faster search using an index (run `sudo updatedb` first)
history | grep a.csv                          # search past commands related to a.csv
```

**Special/wildcard characters:** `*` (any characters), `{}` (brace expansion, e.g. `{1..10}`), `?` (single character).

## 🧮 Misc Utilities

```bash
bc          # calculator in linux
cal          # calendar
uptime        # shows how long the system has been running & number of logged-in users
```

## 🔐 sudo & Users

```bash
sudo command                 # "superuser do" — run a single command with root/admin
                              # privileges without logging in as root
su                              # switch user / log in as a different user
exit                              # exit the current shell/session
sudo yum install nginx              # if not root, use sudo to install packages
```

```bash
alias l="ls -ltr"    # create a shortcut/alias for a command
```

## 🗜️ Compression

```bash
gzip -k a1.csv          # create a compressed (.gz) copy of a file, keeping the original
gunzip a1.csv.gz          # decompress a .gz file
tar -cvf archive.tar dir/   # create a tar archive
tar -xvf archive.tar         # extract a tar archive
tar -czvf archive.tar.gz dir/ # create a compressed tar.gz archive
zip -r archive.zip dir/        # compress into a zip archive
unzip archive.zip                # extract a zip archive
```

## 🌐 Downloading & APIs

```bash
wget url-of-file       # download a file from the internet
curl api-url             # call an API from linux
curl -O url                # download and save with the remote filename
```

## 📦 Package Management

```bash
apt install nginx                    # install a package (Debian/Ubuntu)
sudo yum install nginx                 # install a package (RHEL/CentOS)
sudo dnf install nginx                   # install a package (newer RHEL/Fedora)
rpm -qa | grep app_name                    # check installed apps (rpm-based systems)
dnf list installed                           # list installed apps (dnf-based systems)
apt list --installed                           # list installed apps (Debian/Ubuntu)
```

## ⚙️ Services (systemctl)

```bash
systemctl start servicename          # start a service
systemctl stop servicename             # stop a service
systemctl restart servicename            # restart a service
systemctl status servicename               # check status of a service
systemctl enable servicename                 # enable service to start on boot
systemctl list-units --type=service --all      # list all services
journalctl -u servicename                        # view logs for a service
```

## 🌱 Environment Variables

```bash
printenv                          # list all existing environment variables
export JAVA_HOME=/path/to/java      # set an environment variable
echo $JAVA_HOME                       # print the value of a variable
```

## 🔤 String / Text Processing

```bash
cut -c1-2 filename          # display the first 2 characters of each line in a file
sed -n '5p' filename          # display only the 5th line of a file
                                #  -n suppresses sed's default behavior of printing every line
                                #  5p means "print line 5"
                                #  Without -n it prints the whole file plus a duplicate of line 5

sed -i 's/my/their/g' a1.csv     # replace every occurrence of "my" with "their" IN the file
                                    #  s = substitute, g = globally (all matches, not just first)
                                    #  -i edits the file in place; without -i it only prints to screen

tr '[:lower:]' '[:upper:]' < a1.csv    # translate lowercase to uppercase (character-by-character)
tr -d 'text_to_delete' < a1.csv           # delete specified characters from input
                                             #  tr only reads from stdin, so use < file or pipe with cat

truncate -s 50M a1.csv        # change the size of a file (e.g. set to 50MB)
echo ABCDE | fold -w1           # print each character of a string on its own line
awk '{print $1}' filename          # print the first column/field of each line
awk -F',' '{print $2}' filename      # print 2nd field using comma as the delimiter
```

## 🔑 Remote Access

```bash
ssh user@hostname                   # log in to a remote linux server/VM over the network
scp file user@hostname:/loc/           # copy a file from local terminal to the remote linux VM
scp user@hostname:/loc/file .            # copy a file from the remote VM back to local
```

## 🛡️ Permissions

```
-rw-r--r--  1  root  root   19  Aug 9 17:06  a111.csv
```
Breaking down `-rw-r--r--`:
- 1st char → file type (`-` = regular file, `d` = directory, `l` = symlink)
- Next 3 chars (`rw-`) → **owner** permissions (read, write, execute)
- Next 3 chars (`r--`) → **group** permissions
- Last 3 chars (`r--`) → **others** permissions

`root root` → first is the **owning user**, second is the **owning group**.

```bash
chmod a+rwx a1.txt         # give read, write, execute permission to everyone
                             #  a=all, u=user(owner), g=group, o=other
                             #  + adds a permission, - removes it, = sets it exactly

chmod 755 a1.txt              # numeric mode: owner=rwx(7), group=r-x(5), others=r-x(5)
                                #  r=4, w=2, x=1 — add them up per role

chown new_username filename       # change ownership (owner) of a file
chgrp new_groupname filename        # change group ownership of a file
chown new_user:new_group filename     # change both owner and group at once
```
> Only the **owner** (or root) can change a file's permissions/ownership.

## 💾 Memory & Disk Info

```bash
free -h          # check free/used RAM (human-readable)
top                # live view of RAM and CPU utilization (press q to quit)
htop                 # improved, more interactive version of top (if installed)
du -sh dirname          # check disk usage of a directory (summarized, human-readable)
df -h                     # check filesystem/disk space usage
```

## 🖥️ System & Process Info

```bash
hostname                     # check the host name
lscpu                          # check CPU info
ps -ef | grep nginx              # check if a process (e.g. nginx) is running
ps aux                             # list all running processes
pgrep processname                    # see the process ID(s) of a running process
kill -9 PID                            # forcefully stop a process by its PID
kill PID                                 # gracefully stop a process by its PID
killall processname                        # kill all processes matching a name
jobs                                          # list background jobs of current shell
command &                                       # run a command in the background
nohup command &                                   # keep a command running after logout
```

## 📜 Writing a Script

```bash
#!/bin/bash
# The shebang line tells the OS which interpreter should run this script.
#   #!        — special marker the kernel recognizes
#   /bin/bash — full path to the program that runs this script

echo "What is your name"
read name

echo "Welcome to linux $name"
```

```bash
bash scriptname     # run the script using bash
chmod +x scriptname    # make the script executable
./scriptname             # run it directly (requires execute permission + shebang)
```

## 🌐 Networking

```bash
ifconfig                       # check IP address / network interfaces (older tool)
ip addr                           # check IP address / network interfaces (modern tool)
ping website_name                   # check if a server/website is reachable
telnet ip port                        # check if a specific IP:port is open
curl -I website_name                    # check HTTP response headers of a website
netstat -tulnp                             # list listening ports and related processes
ss -tulnp                                    # modern replacement for netstat
nslookup domain_name                           # resolve a domain name to its IP
traceroute domain_name                           # trace the network path/hops to a destination
```

## 👤 User Management

```bash
useradd user_name       # add a new user
passwd user_name           # set/change the password of a user
userdel user_name             # delete a user
userdel -r user_name             # delete a user along with their home directory
usermod -aG groupname user_name    # add a user to a group
groups user_name                     # show groups a user belongs to
id user_name                           # show UID, GID, and group memberships
```

ip addr (or ip a) replaces the deprecated ifconfig — shows interfaces, IPs, MACs, state (UP/DOWN).
ip route (or ip r) replaces route — shows routing table, default gateway, subnet routes.
-br = brief output flag.
CIDR notation (/20, /8) — you should be able to calculate subnet ranges and host counts.

The server was never down. Only the "shouting" (ICMP/ping) was blocked. The "web door" (port 443/HTTPS) was open the whole time.

Why admins do this
Ping (ICMP) is often blocked on purpose because:

Attackers use it to scan networks and find live servers ("ping sweeps").
It can be abused for certain flood/DoS attacks.
But blocking ping doesn't affect the real functionality of the server, since real traffic (web, database, SSH, etc.) travels over TCP/UDP ports, not ICMP.

The practical lesson
If ping fails, don't conclude "server is down." Instead test the actual port/protocol the service uses:


curl -I https://google.com          # test HTTPS (port 443)
nc -zv google.com 443               # test if port 443 is open
telnet google.com 443 

ss -tuln
Each letter is a flag combined together:

Flag	Meaning
-t	show TCP sockets
-u	show UDP sockets
-l	show only listening sockets (services waiting for incoming connections)
-n	show numeric addresses/ports (don't resolve to hostnames/service names — faster, avoids DNS lookups)
So ss -tuln = "show me every TCP and UDP port that's currently listening on this machine, using raw numbers not names."

ss -tulnp — adds -p to show the process/PID using each port (needs sudo for full visibility). This is the single most useful command for "what process is using port 8080?"

how to check whether a port is listening- ss -tuln
to check routing table-ip route