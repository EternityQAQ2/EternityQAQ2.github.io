---
title: Vaultwarden User Guide
createTime: 2026/12/22 11:02:05
permalink: /en/blog/qloszdm6/
tags:
  - vaultwarden
  - Computer Tools
---

[Vaultwarden](https://github.com/dani-garcia/vaultwarden) is a lightweight, open-source server compatible with Bitwarden. By deploying it on your own server and using the official Bitwarden clients, you can securely sync passwords across computers, phones, tablets, and browsers.

## Why Do You Need a Password Manager?

As the number of devices and accounts grows, relying solely on built-in browser password managers makes syncing across devices and browsers less convenient. Reusing passwords, recording passwords manually, or choosing weak passwords for convenience also increases security risks.

With Vaultwarden, you can manage login credentials in one place and synchronize your vault across devices. It can also generate strong passwords, store secure notes, and provide two-step login and security reports.

## What Is Vaultwarden?

Vaultwarden is an open-source implementation of the Bitwarden server API. It works with the [official cross-platform Bitwarden clients](https://bitwarden.com/download/), including mobile apps, desktop apps, browser extensions, and the web vault.

Its main features include:

- Managing logins, payment cards, identities, secure notes, and SSH keys
- Generating strong passwords and passphrases
- Protecting accounts with two-step login (2FA)
- Checking weak, reused, and exposed passwords through security reports
- Securely sharing text or files

## Why Choose Vaultwarden?

- Open source and self-hostable, giving you control over your data and service
- Low resource requirements, making it suitable for individuals and small teams
- Compatible with official Bitwarden clients for a consistent cross-platform experience
- Ready to use after deployment, with straightforward everyday operation

::: note
Self-hosting does not eliminate the need for security maintenance. The server still needs properly configured HTTPS, timely updates, and regular backups of the database and attachments.
:::

## Getting Started

### 1. Create an Account

This guide uses a self-hosted service as an example. After receiving an invitation, open the specified registration page using your **invited email address**. Follow the instructions to enter your name and set a master password.

Your master password is the key to unlocking your vault. If you forget it, you generally cannot recover the data in your vault. Choose a sufficiently long, memorable master password and keep a secure backup. Do not store your master password in the same vault.

### 2. Sign In to the Web Vault

Sign in using your registered email address and master password. When you first sign in, the web vault provides introductory guidance, such as importing passwords and installing browser extensions.

![Vaultwarden web vault](/assets/vaultwarden/vaultwarden-web-vault.png)

### 3. Install the Browser Extension

Using Chrome as an example, open the Chrome Web Store, search for **Bitwarden Password Manager**, and install the extension after confirming that the publisher is **Bitwarden Inc.**

![Bitwarden Chrome extension](/assets/vaultwarden/bitwarden-chrome-extension.png)

If you use a self-hosted service, select "Logging in on" on the extension's login screen, choose "Self-hosted," and enter the server URL provided by your administrator. Save the settings and sign in with your registered email address and master password.

![Bitwarden self-hosted login](/assets/vaultwarden/bitwarden-self-hosted-login.png)

### 4. Export Data from Your Previous Password Manager

The export options vary by platform.

#### Chrome

Open `chrome://password-manager/settings` and select "Export passwords."

#### Edge

Open `edge://wallet/passwords` and select "Export passwords" on the password management page. If that address does not open, search for "passwords" in Settings to find the password management page.

#### Firefox

Open `about:logins`, click the menu in the upper-right corner, and select "Export Logins."

#### Passwords App on iPhone or iPad

1. Install **Bitwarden Password Manager** from the App Store.
2. Open Bitwarden. If you use a self-hosted service, switch the login server to "Self-hosted" and enter your server URL.
3. After signing in to Bitwarden, open Apple's built-in Passwords app.
4. Select the accounts you want to migrate, tap the More button in the upper-right corner, and choose to export passwords or export data to another app.
5. Select Bitwarden as the destination app and follow the system prompts to complete the import.

::: warning
CSV files exported by browsers usually store passwords in **plain text**. Once you have imported the data and verified it, securely delete the file. Do not send it through messaging services or ordinary email.
:::

### 5. Import Passwords into Vaultwarden

Sign in to the web vault and go to Tools → Import Data. Choose the format corresponding to your previous password manager and upload the exported file. After importing, check a few entries to confirm that their usernames, passwords, and URLs have migrated correctly.

### 6. Set Up Two-Step Login (Recommended)

Go to Settings → Security → Two-step Login and follow the instructions to connect an authenticator.

Use an independent authenticator, such as Microsoft Authenticator, Aegis, 2FAS, or Bitwarden Authenticator. Do not store your two-step login codes only in the vault you are protecting; otherwise, you may be unable to access those codes if your vault cannot be unlocked.

After enabling two-step login, save your recovery code immediately and confirm that the authenticator generates codes correctly.

### 7. Enable Autofill

#### Browser

Open the Bitwarden extension settings and enable autofill. Start by using autofill when selecting a vault item or by pressing a keyboard shortcut. If you enable autofill on page load, be mindful of phishing websites and lookalike domain names.

#### iPhone or iPad

Search for "AutoFill & Passwords" in system settings and enable Bitwarden. Once you confirm that it works, you can disable other password providers, such as Apple's Passwords app, if desired to avoid duplicate suggestions.

### 8. Start Using Vaultwarden

Your account is now registered, your data imported, and autofill configured. Test saving, syncing, and autofilling credentials on a few frequently used websites before gradually migrating your everyday accounts to Vaultwarden.

## Common Features

### Vault

Click "Add" in the upper-right corner to create the following types of vault items:

- Logins
- Payment cards
- Identities
- Secure notes
- SSH keys

![Vaultwarden vault items](/assets/vaultwarden/vaultwarden-vault-items.png)

### Send

Send allows you to share text or files securely. When creating a share link, you can configure an access password, expiration date, maximum access count, and deletion date as needed.

### Tools: Password Generator

The password generator can create random passwords, passphrases, and usernames. Save generated credentials directly to the appropriate item in your vault so that you do not forget to save them after copying.

![Vaultwarden password generator](/assets/vaultwarden/vaultwarden-password-generator.png)

### Tools: Security Reports

Security reports help identify exposed passwords, reused passwords, weak passwords, insecure websites, accounts without two-step login, and items potentially affected by data breaches. Reports alert you to risks; after identifying an issue, visit the affected site to change the password or enable two-step login.

![Vaultwarden security reports](/assets/vaultwarden/vaultwarden-security-reports.png)
