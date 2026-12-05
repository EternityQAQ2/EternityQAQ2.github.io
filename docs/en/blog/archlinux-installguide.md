---
title: archlinux Dual-Boot Installation Guide
tags:
  - arch linux
createTime: 2026/06/24 19:25:23
permalink: /en/blog/7o0l5na8/
---
For a detailed video tutorial, see: [From Getting Started with LinuxMint to a Detailed ArchLinux Installation Guide](https://www.bilibili.com/video/BV19DBqB4EY4/)
## What Is Arch linux
Arch Linux is a Linux distribution. Current mainstream Linux distributions include Ubuntu, Fedora, Linux Mint, CachyOS, and others, belonging to different distribution families. The three main families are Debian, RPM, and Arch Linux. For example, the widely known Ubuntu belongs to the Debian family.

<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/image-0.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">List of linux distributions [1]</div>
</center>


Different distribution families have different focuses. The Debian family generally has stable versions, is suitable for long-term service deployment, and is favored by enterprises. The Red Hat family mainly targets enterprises; apart from the community edition Fedora, other versions can provide additional enterprise support services. Kali is specialized for cybersecurity, while Arch Linux's core feature is rolling updates.
## Why Choose arch linux?
First, Arch Linux uses rolling updates, allowing you to obtain the latest packages promptly. Second, its comprehensive [Wiki and forums](https://archlinux.org/) make it easy to search for and resolve problems; even if the documentation does not cover an issue, you can ask for help in the forums. Finally, Arch Linux allows complete system customization, offering extensive possibilities for exploration and a very high ceiling.
<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/image--1.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">My arch linux</div>
</center>

## Preparing to Install Arch linux

### 1 Prepare a Bootable USB Drive
I recommend using [ventoy](https://www.ventoy.net/en/index.html) to create a bootable USB drive.
1. Prepare an unused USB drive with more than 4GB of storage (**creating the bootable drive will format the USB drive**), then visit the official website and download the software archive.
2. Extract it, double-click `Ventoy2Disk.exe`, and follow the instructions to install it (exFAT+MBR by default)
3. Choose a Chinese mirror from the [Arch linux official website](https://archlinux.org/download/) to download the image (for example, the [Alibaba Cloud arch linux mirror](https://mirrors.aliyun.com/archlinux/iso/2026.06.01/)).
4. Drag the image onto the `ventoy` USB drive.

### 2 Steps in Windows

#### Time Conflicts Between Operating Systems
When multiple operating systems are installed on a device, they derive their current time from the same hardware clock. By default, windows uses `localtime`, while linux uses `UTC`. For an Arch + Windows dual-boot setup, I recommend configuring Windows to use `UTC` rather than making Linux use `localtime`. In Windows, **open PowerShell as administrator** and run [4]:
```powershell
reg add "HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\TimeZoneInformation" /v RealTimeIsUniversal /d 1 /t REG_DWORD /f
```
#### Disable Fast Startup [5]
In the windows search bar, search for `Power` --> `Choose a power plan` --> in the list on the left of the window, select `Choose what the power buttons do` --> `Change settings that are currently unavailable` --> confirm that `Fast startup` is disabled

My system does not have this option. If yours does, disable it.

<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/image.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">Confirm that Turn on fast startup is disabled</div>
</center>


#### Disable BitLocker
This feature is pretty damn useless for most ordinary users. I recommend disabling it whether or not you are installing a dual-boot setup.

<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/image-20260624180138675.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">Right-click the windows button—Disk Management; if (BitLocker Encrypted) is shown, unlock it</div>
</center>

In win11, go to `Settings`-->`Privacy & security`-->`Device encryption`-->turn off `Device encryption`.

<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/image-20260624180554494.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">Path to unlocking</div>
</center>

PS: It seems that after installing a dual-boot setup and using `grub`, the `Device encryption` option no longer appears in the location above.

#### Shrink the Disk

Right-click the win11 logo, open Disk Management, select the volume you want to shrink, right-click—Shrink Volume, and shrink it by the amount of disk space you want to allocate to arch linux.

<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/image-20260624181336101.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">Where to find Disk Management</div>
</center>

I recommend allocating at least 80GB or more so that you can ~~have fun~~ have enough for everyday use.
If you only want to try dual booting, 40GB is enough.

<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/image-20260624182130486.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">Amount of disk space to shrink</div>
</center>


### 3 Enter the BIOS
Shut down and restart. During startup, repeatedly press the BIOS entry key (commonly `F2`, `Del`, `F7`, or `Esc`, depending on the motherboard brand) to enter the BIOS settings. (Mine is an ASUS TUF Gaming laptop, which uses `F2`.)

#### Disable Secure Boot (Secure Boot)
Its location varies by computer, but it is generally in the `security` or `boot` menu.
#### Adjust the Boot Order
Move the USB drive ahead of windows boot manager in the boot order.

After completing all the steps above, save the bios settings (usually `F10`) and continue.

## Installing Arch linux
There are two ways to install Arch linux: with the `arch install` command, or manually. I recommend manual installation.

After entering the `live` environment (the environment used to install a system is generally called the `live` environment), select the `arch-linux` iso, choose `boot in normal mode`, select `arch linux install medium(x86_64,UEFI)`, and wait a while to enter the `live` environment.

### archinstall
Before running the installer, I recommend running `lsblk -pf` and `lsblk` to inspect the computer's disks and partition layout, confirm the target installation disk, and avoid mistakes.
#### Correspondence Between Physical Disks and Device Names
- Different physical disks correspond to different device names, for example:
  - `/dev/nvme0n1`, `/dev/nvme1n1`: NVMe SSDs
  - `/dev/sda`, `/dev/sdb`: SATA disks or USB storage devices
- Partitions on the same disk end in numbers, for example:
  - `/dev/nvme0n1p1`: partition 1 of the `nvme0n1` disk
  - `/dev/sda2`: partition 2 of the `sda` disk

#### Identifying Existing Partitions

Common ways to identify Windows partitions:

- A partition with `FSTYPE=vfat`, `FSVER=FAT32`, and `LABEL=SYSTEM` is usually the Windows EFI system boot partition. It stores Windows Boot Manager boot files; deleting or formatting it may prevent Windows from starting.
- An `ntfs` partition whose `LABEL` is a Windows disk name (such as `OS` or `Windows`) is a Windows data partition. Do not delete it.

- A partition with `LABEL=RESTORE` or a similar name is usually a manufacturer recovery partition used for system recovery. Do not delete it.

Summary:

Do not modify or delete existing partitions unless you clearly understand the purpose of each one.
When installing Arch Linux, prioritize creating new Linux partitions in the unallocated space produced by shrinking a volume in Windows.

To learn more about the computer's disk partition layout, use:

```bash
fdisk -l
```
This command shows the start and end positions, capacities, and types of the partitions on the disk. For example:
```sh
Device             Size    Type
/dev/nvme0n1p1     260M    EFI System
/dev/nvme0n1p2      16M    Microsoft reserved
/dev/nvme0n1p3    262.9G   Microsoft basic data
/dev/nvme0n1p4     940M    Windows recovery environment
/dev/nvme0n1p5    110.9G   Microsoft basic data
/dev/nvme0n1p6      22G    EFI System
/dev/nvme0n1p7     200M    Windows recovery environment
/dev/nvme0n1p8      95M    EFI System
/dev/nvme0n1p9     79.7G   Linux root (x86-64)
```
Here:
* `EFI System`: EFI boot partition, used to store operating system boot files.

* `Microsoft reserved`: a reserved partition on a Windows GPT disk.

* `Microsoft basic data`: a regular Windows data partition (usually NTFS).

* `Windows recovery environment`: a Windows recovery environment partition.

* `Linux root`: the Linux root partition.

Note: The number, sizes, and names of partitions may vary between computers. Refer to your actual output.

---
#### archinstall Steps
New versions of `archinstall` provide network connectivity functionality. If you cannot connect to the network, use the following commands in the `live` environment.
```sh
iwctl

```
Enter the `iwd` environment. [3]
```sh
device list 
station wlan0 scan #w\an0 is the device name obtained in the previous step, usually wlan0
station wlan0 get-networks
station wlan0 connect “{wifi_name}” #For example, my wifi name is hit, so this is station wlan0 connect “hit”
```

<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/image010.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">arch install interface</div>
</center>


Refer to the following settings:
- `Mirrors and repositories` --> `select regions` --> set to `China` (use `/` to search)
- `Mirrors and repositories` --> `optional repositories` --> select the `multilib` 32-bit repository.
- `Dist configuration` --> `partioning` --> `Manual partioning` to partition the disk. Be especially careful here, or you may **format the windows system**. Select the disk you want to allocate and do the following:
    1. Allocate 100MB (some systems recommend 500MB), select `fat32` for the filesystem (filesystem), and `/efi` for the mount point (mountpoint). Press Enter, then `mark as bootable`. Press Enter again, then `mark as ESP`.
    2. Allocate the remaining free space, choose `btrfs` as the filesystem (filesystem), press Enter, choose `mark as compressed`, and press Enter.
        1. `set subvolumes` --> `add subvolume` --> set the name to `@` --> set mountpoint to `/`.
        2. Select the current partition again, press Enter, `set subvolumes` --> `add subvolume` --> set the name to `@home` --> set mountpoint to `/home`.
    <center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/imagelinx.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">Screenshot before creating subvolumes [6]; after they are created, mountpoint on the second row will show both subvolumes</div>
    </center>
- `Bootloader`  --> `Bootloader` --> change to `Grub`.
- `Hostname` --> choose a hostname you like, keeping it short. Suggested naming format: arch+English name, such as archlinx.
- `Authenticacion` -->`root password` -->set a password (digits only are recommended; avoid upper- and lowercase letters, which are easy to mistype)
- `Authenticacion` --> `User account` --> `add a user` --> enter an English username distinct from root, such as linx. The password can be the same as root's; digits only are also recommended. --> Make the regular user a superuser (should "linx" be a superuser(root)?yes.) --> Confirm and exit. (This superuser is not root; it joins the `wheel` group and has `sudo` privileges.)
- `applications` --> `bluetooth` -->yes.
- `applications` --> `audio` -->`pipewire`.
- `network configuration` --> `use network manager(default backend)`
- `additional packages` --> use `/` to search for and install the following packages:
    1. os-prober
    2. efibootmgr 
    3. exfatprogs
    4. fuse3
- `timezone`  --> use `/` to search for shanghai and add the `Asia/shanghai` time zone.
Finally, press `install`, wait, and reboot after installation completes. 

After installation, open `sudo vim /etc/default/grub`, use `G` to reach the bottom of the file, and uncomment `GRUB_DISABLE_OS_PROBER=false` to enable `os-prober` dual-boot detection.
#### A Word About archinstall:
There are several reasons I do not recommend it:

First, it still has some bugs. For example, `arch install` requires reformatting even after a partition has already been formatted, and I once encountered an issue where `grub` could not recognize the system. (I eventually found a problem with the `grub` configuration and two missing packages: `os-prober` and `exfat-utils`.)

Second, beginners may find it difficult to understand what `arch install` actually does. How does it install grub? How does it install packages? Manually installing `arch linux` is itself part of the learning process.

Third, I feel that Chinese video and written tutorials for `archinstall` are less complete than those for manual installation. They mainly describe the `archinstall` process without discussing problems that may appear afterward. For example, Chinese tutorials addressing the `grub` recognition issue above are lacking. Manual installation tutorials, such as those by [Lin Changfeng Shorin709
](https://space.bilibili.com/9202840), explain potential problems and solutions in greater detail.

Fourth, `archinstall` versions change quickly, so tutorials can easily fall behind.

### Manually Installing Arch Linux [2]
Return to the point where you have just entered the `live` environment.
<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/imagechroot.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">live environment [7]</div>
</center>

#### 1 Connect to the Network
```sh
iwctl

```
Enter the `iwd` environment. [3]
```sh
device list 
station wlan0 scan #w\an0 is the device name obtained in the previous step, usually wlan0
station wlan0 get-networks
station wlan0 connect “{wifi_name}” #For example, my wifi name is hit, so this is station wlan0 connect “hit”
```
Use `ctrl+c` or `exit` to exit.

#### 2 Ensure the Time Is Accurate
Use `timedatectl` to ensure the system time is synchronized and check whether NTP (Network Time Protocol) is enabled. If it is not, enable it with `timedatectl set-ntp true`.

#### 3 Automatically Configure Mirrors with Reflector [3]
```sh
reflector -p https -a 12 -c cn --v --sort rate --save /etc/pacman.d/mirrorlist
pacman -Sy
```

#### 4 Partition the Disk
Use `lsblk -pf` or `fdisk -l` to inspect the partitions. Mainly identify the windows partitions and the system partitions you plan to allocate to `arch linux`. Existing partitions are generally not the target partitions (unless they are linux partitions from repeated dual-boot reinstalls)
```sh
Device             Size    Type
/dev/nvme0n1p1     260M    EFI System
/dev/nvme0n1p2      16M    Microsoft reserved
/dev/nvme0n1p3    262.9G   Microsoft basic data
/dev/nvme0n1p4     940M    Windows recovery environment
/dev/nvme0n1p5    110.9G   Microsoft basic data
/dev/nvme0n1p6      22G    EFI System
/dev/nvme0n1p7     200M    Windows recovery environment
/dev/nvme0n1p8      95M    EFI System
/dev/nvme0n1p9     79.7G   Linux root (x86-64)  #I have already created a linux partition
```
If you have just shrunk free space in windows, you should not see partition information for it. For example, I have just shrunk the `/dev/nvme0n1` disk in windows. Compared with the earlier list, `/dev/nvme0n1p8` and `/dev/nvme0n1p9` are absent. Windows also shows the disk id and its partition information when shrinking a volume, so `fdisk -l` and `lsblk -pf` make it easy to identify the disk space allocated to linux.

After identifying the partition model, use `cfdisk {disk_device}` to mount the disk and allocate linux space.

For example, `cfdisk /dev/nvme0n1`.
<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/archlinux-installguide/imagecfdisk.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">cfdisk environment [6]</div>
</center>

If select label type appears, choose gpt.
Use the following partition layout as a reference:

| Mount point | Partition type | Comment | Recommended size |
|--------|----------|------|----------|
| `/efi` | EFI System | EFI system partition | 100MB (allocate 512MB if space permits) |
| `/` | Linux root (x86-64) | Root directory | Remaining device space, more than 40 GB (officially at least more than 23 GB) |


Detailed instructions:
1. Run cfdisk on the disk to allocate.
2. `new`-->`partition size = 100MB` -->select the created partition-->`type`-->change to `EFI system`.
3. `new`-->`partition size = all remaining space` -->keep the type as `linux filesystem`.

Questions:
1. Why create a new efi partition?
Answer: If linux's efi boot files share a partition with windows, windows updates may invalidate linux's efi boot files (testing showed that even when they are on different efi partitions, windows can still affect grub's recognition of the linux system).
2. Why not create a swap partition (virtual memory)? Answer: We will use zram.

#### 5 Format the Partitions (and Create Filesystems on Them)
After creating partitions, you must format each new partition with a suitable filesystem.
Linux filesystems generally use `ext4` or `btrfs`. `btrfs` is a newer filesystem supporting snapshots. Its main feature is saving system snapshots (like saved games), making it easy to "roll back" after a system crash. I recommend the `btrfs` filesystem.
```sh
lsblk -pf #Inspect the partitions
mkfs.fat -F 32 /dev/efi_system_partition #(the EFI system partition created earlier)
# If the partition created earlier is /dev/nvme0n1p8, use: mkfs.fat -F 32 dev/nvme0n1p8
#Do not mistype this, or you bear the consequences.
mkfs.btrfs /dev/root_partition #(root partition)
#If the partition created earlier is /dev/nvme0n1p9, use: mkfs.btrfs /dev/nvme0n1p9
#Do not mistype this, or you bear the consequences.
```

#### 6 Temporarily Mount the Partitions
Mount the root disk volume at /mnt
```sh
 mount /dev/root_partition /mnt  # Root partition name: replace root_partition with the root partition name
 # For example: mount /dev/nvme0n1p9
```
Create two subvolumes: `@` for the root directory (`/`), and `@home` for user home directories (`/home`). They are separated because all user configuration and personal data in Linux are stored under `/home`. Separate subvolumes allow independent snapshots and rollbacks of the system and user data without affecting each other.
```sh
btrfs subvolume create /mnt/@
btrfs subvolume create /mnt/@home
btrfs subvolume list /mnt #Confirm the subvolumes
umount /mnt #Unmount
```
#### 7 Mount the Partitions for Installation and Install the System
Mount the Btrfs subvolumes:

```bash
# Mount the root subvolume @ at /mnt
mount -t btrfs -o subvol=/@,compress=zstd /dev/root_partition /mnt
# Replace root_partition with the actual partition name, such as /dev/nvme0n1p9

# Mount the home subvolume @home at /mnt/home
mount --mkdir -t btrfs -o subvol=/@home,compress=zstd /dev/root_partition /mnt/home
# Replace root_partition with the actual partition name, such as /dev/nvme0n1p9
```
`@` and `@home` are on the same Btrfs partition. Subvolumes separate the root directory and user data for independent snapshot management. `-o compress=zstd` enables zstd transparent compression to save space.

Mount the EFI partition (ESP)
```bash
mount --mkdir efi_system_partition /mnt/efi
# Replace efi_system_partition with the actual partition name, such as /dev/nvme0n1p8
df -h 
#Inspect the mounts
```
Install the system [3]
```bash
# amd-ucode is microcode used to fix and optimize the CPU; Intel users should install intel-ucode
pacstrap -K /mnt base base-devel linux linux-firmware btrfs-progs networkmanager vim sudo amd-ucode nano
# -K initializes the keys
# base contains the basic packages
# base-devel is used when compiling other software
# linux is the kernel and can be replaced
# linux-firmware contains firmware
# btrfs-progs provides Btrfs filesystem management tools
# networkmanager provides networking and is the standard networking tool in desktop environments
# vim is a text editor; you can replace it with another, such as nano or neovim
# sudo relates to privilege management
# nano: use nano if you do not know vim. For basic nano operations, just remember Ctrl+F to search, Ctrl+S to save, and Ctrl+X to exit.

```
#### 8 Generate the fstab File
At startup, the system automatically mounts each partition to its corresponding directory according to `/etc/fstab`, so you do not need to run the previous `mount` commands manually.
```bash
genfstab -U /mnt > /mnt/etc/fstab
```

#### 9 chroot into the Newly Installed System
The following steps require interacting directly with the newly installed system's environment, tools, and configuration as though you had booted into it. Please chroot into the newly installed system:
```bash
arch-chroot /mnt
```
#### 10 Set the Time and Time Zone
```bash
ln -sf /usr/share/zoneinfo/Asia/Shanghai /etc/localtime
hwclock --systohc #Set the hardware clock
```
#### 11 Locale and Localization Settings
Programs and libraries rely on locale settings when they need localized text.
```bash
vim /etc/locale.gen #I use vim, so this tutorial mainly uses vim
```
Press `/` to enter search mode, type `en_US.UTF-8`, and press Enter to locate that line. Press `i` to enter insert mode and delete the leading `#` to uncomment it. Press `/` again to enter search mode, type `zh_CN.UTF-8`, and press Enter to locate that line. Press `i` to enter insert mode and delete the leading `#` to uncomment it. Press `Esc` to leave insert mode, then type `:wq` to save and exit.
```bash
locale-gen #Generate locale information
```
Edit the configuration to set the LANG variable
```bash
vim /etc/locale.conf
```
Press `i` to enter edit mode; write `LANG=en_US.UTF-8` to set the system language to English.

Note: Setting the locale to Chinese may cause Chinese characters to appear as squares in the tty (because the TTY has no CJK fonts).
#### 12 Network Configuration
Choose a hostname you like, keeping it short. Suggested naming format: arch+English name, such as archlinx.
```bash
vim /etc/hostname
```
Press `i` to enter edit mode, enter the hostname, press `esc` to leave insert mode, then type `:wq` to save and exit. Basic vim operations will not be explained again below.

#### 13 Set the root Password
```bash
passwd
```
Security advice: Use a strong password (with uppercase and lowercase letters, digits, and symbols) in production environments. On a personal desktop, however, case switching in terminal password fields may respond too quickly and cause accidental input. If you are installing a dual-boot setup and prioritize convenience, you can temporarily set a digits-only password and change it to a strong password later.

#### 14 Install the Bootloader
The following installs GRUB for UEFI boot. If your device uses BIOS boot, refer to the GRUB page on ArchWiki.
```bash
pacman -S grub efibootmgr os-prober exfat-utils 
#efibootmgr manages UEFI boot entries;
#os-prober and exfat-utils are used to find Win11
grub-install --target=x86_64-efi --efi-directory=/efi --boot-directory=/efi --bootloader-id=elan
#Install grub
#--efi-directory specifies the ESP location;
#--boot-directory specifies GRUB's installation directory;
#--bootloader-id can be any boot entry name;
```
Edit GRUB's source file
```bash
vim /etc/default/grub
```
1. Change `GRUB_DEFAULT=0` to `=saved`, then uncomment `GRUB_SAVEDEFAULT=true`.
2. Uncomment the last line, `GRUB_DISABLE_OS_PROBER=false`. (To detect the windows operating system)
Create a link at GRUB's default installation location
```bash
ln -sf /efi/grub /boot/grub
```
Most programs check /boot/grub as GRUB's installation location by default, but our GRUB is in /efi/grub, so create a link for convenience.

Generate the GRUB configuration file
```bash
grub-mkconfig -o /boot/grub/grub.cfg
```
If all goes well, the last few lines of command output will show the locations of the detected Linux kernel and Windows EFI boot entry.

Example output:
```bash
Found linux image: /boot/vmlinuz-linux-lts #I used the long-term support kernel (lts) for one installation.
Found initrd image: /boot/amd-ucode.img /boot/initramfs-linux-lts.img
Found Windows Boot Manager on /dev/nvme0n1p10@/efi/Microsoft/Boot/bootmgfw.efi
```

If this step does not produce the output above, **do not reboot the computer**. Troubleshoot as follows:

1. **Recheck the system installation process** for omissions or configuration errors;
2. **Consult the [Arch Linux Installation Guide](https://wiki.archlinux.org/title/Installation_guide)** and check each step against the official documentation;
3. **Ask AI for help**, describing the specific symptoms and the steps you have taken to help locate the problem.

#### 15 zram Configuration
```bash
pacman -S zram-generator
vim /etc/systemd/zram-generator.conf
```
Configure it as follows:
```bash
[zram0]
zram-size = ram
compression-algorithm = zstd
```
Disable zswap
zswap is a cache for Swap. Before data is written to swap space, zswap compresses it and temporarily places it in memory. This duplicates ZRAM's functionality and introduces complexity, so disable it. [3]
```bash
vim /etc/default/grub
```
Add `zswap.enabled=0` inside GRUB_CMDLINE_LINUX_DEFAULT="".
Regenerate the GRUB configuration file
```bash
grub-mkconfig -o /boot/grub/grub.cfg
```
#### 16 Enable the Network Service
```bash
systemctl enable NetworkManager
```

#### 17 Exit chroot and Reboot the Computer
Make sure `grub-mkconfig` has output kernel information and windows efi information.
```bash
exit
reboot
```
#### 18 Test the System
By default, rebooting enters the configured `grub` interface rather than the `USB live` environment. Otherwise, enter `bios` and adjust the boot order.
Log in to the root account.
Connect to the network:
```bash
nmtui
```
1. Choose activate a connection
2. Select your wifi and connect
3. Press esc to exit

Once the network connection succeeds, the system installation is successful.
Finally, install something fun:
```bash
pacman -Sy
pacman -S fastfetch
```

For a more detailed wiki, see: [Arch Linux wiki](https://archlinux.org/)
I will write about how I configured my system later.


---
## References
1. [Deepin Forum - Arch Linux Installation Discussion](https://bbs.deepin.org/en/post/209759)
2. [Official Arch Linux Installation Guide](https://wiki.archlinux.org/title/Installation_guide)
3. [Shorin ArchLinux Guide](https://github.com/SHORiN-KiWATA/Shorin-ArchLinux-Guide/wiki)
4. [Arch Linux Chinese Wiki - System Time](https://wiki.archlinuxcn.org/wiki/%E7%B3%BB%E7%BB%9F%E6%97%B6%E9%97%B4)
5. [Preparation Before Installing Any Linux System](https://github.com/SHORiN-KiWATA/Shorin-ArchLinux-Guide/wiki/%E5%AE%89%E8%A3%85%E4%BB%BB%E6%84%8FLinux%E7%B3%BB%E7%BB%9F%E7%9A%84%E5%89%8D%E6%9C%9F%E5%87%86%E5%A4%87%E5%B7%A5%E4%BD%9C)
6. [From Getting Started with LinuxMint to a Detailed ArchLinux Installation Guide](https://www.bilibili.com/video/BV19DBqB4EY4/)
7. [Follow Along to Complete an archinstall Installation](https://www.bilibili.com/video/BV1RkwLzdEfb)