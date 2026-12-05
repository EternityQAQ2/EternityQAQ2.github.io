---
title: Customizing Windows Fastfetch with Frieren
tags:
  - fastfetch
createTime: 2026/07/12 23:00:50
permalink: /en/blog/gfs2727u/
---
Project repository: [fastfetch-cli/fastfetch: A maintained, feature-rich and performance oriented, neofetch like system information tool.](https://github.com/fastfetch-cli/fastfetch)

### Preview

<center>
    <img style="border-radius: 0.3125em;
    box-shadow: 0 2px 4px 0 rgba(34,36,38,.12),0 2px 10px 0 rgba(34,36,38,.08);" 
    src="/assets/windows_fastfetch/Pasted image 20260706170259.png">
    <br>
    <div style="color:orange; border-bottom: 1px solid #d9d9d9;
    display: inline-block;
    color: #999;
    padding: 2px;">My Windows Fastfetch setup</div>
</center>

### Tutorial

#### Installation (choose one)
- [scoop](https://scoop.sh/#/apps?q=fastfetch): `scoop install fastfetch`
- [Chocolatey](https://community.chocolatey.org/packages/fastfetch): `choco install fastfetch`
- [winget](https://github.com/microsoft/winget-pkgs/tree/master/manifests/f/Fastfetch-cli/Fastfetch): `winget install fastfetch`
- [MSYS2 MinGW](https://packages.msys2.org/base/mingw-w64-fastfetch): `pacman -S mingw-w64-<subsystem>-<arch>-fastfetch`


#### Setting up Frieren

1. Create a folder named `fastfetch` in `C:\Users\{your_username}\.config`.
2. Copy my config and Frieren files into that folder. Rename them to `config.jsonc` and `frieren.txt`.

Download the files below:


<a href="/assets/windows_fastfetch/config.jsonc" download>Configuration file 1: config.jsonc</a>

<a href="/assets/windows_fastfetch/frieren.txt" download>Configuration file 2: frieren.txt</a>


### Credits
This is not my original work; I made a few small improvements. The original came from a GitHub discussion where people shared their customized Fastfetch setups.