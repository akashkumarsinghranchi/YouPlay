# 🍿 YouPlay — Distributed Real-Time Video Synchronization Engine for Android

<div align="center">

[![Android Platform](https://img.shields.io/badge/Platform-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://developer.android.com/)
[![WebSocket](https://img.shields.io/badge/Networking-WebSocket_Real--Time-010101?style=for-the-badge&logo=socketdotio&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
[![Google Play Store](https://img.shields.io/badge/Google%20Play-Published_App-34A853?style=for-the-badge&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.dilwado.youplay)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

<br/>

> **Engineered by [Akash Kumar Singh](https://github.com/akashkumarsinghranchi)**  
> Software Engineer & Distributed Systems Architect · Sarala Birla University (SBU), Ranchi · Founder @ [Dilwado.com](https://dilwado.com)

</div>

---

## 🌟 Executive Overview & Architecture

**YouPlay** is an Android watch-party application published on the **Google Play Store** that allows distributed groups of friends to watch videos in lockstep synchronization.

Synchronizing media playback across heterogenous mobile networks (4G, 5G, Wi-Fi) with variable packet latency presents non-trivial distributed systems challenges. YouPlay implements a **NTP-style clock-drift compensation algorithm** and state reconciliation protocol over bi-directional WebSockets, keeping video playback timestamps within **<50ms delta** across all room participants.

---

## ⚡ Distributed Systems Features

- ⏱️ **Network Time Protocol (NTP) Clock Sync**: Continually pings the centralized coordinator to compute Round Trip Time (RTT) and local clock skew, ensuring frame-accurate playback triggers.
- 🔄 **State Machine Seeking & Buffering**:
  - Automatically sends pause/buffer events when any participant experiences network packet degradation.
  - Resumes playback synchronously once all client buffers reach minimum threshold (`all-ready` handshake).
- 💬 **Ephemerally Sharded Room Chat**: Lightweight real-time text chat and animated reactions running over multiplexed WebSocket data channels.
- 📱 **Native ExoPlayer / Media3 Integration**: Hardware-accelerated video decoding utilizing Android's latest media pipeline.

---

## 🛠️ Stack & Technologies

- **Client Runtime**: Native Android (Kotlin / Java)
- **Media Engine**: AndroidX Media3 (ExoPlayer)
- **Real-Time Protocol**: WebSockets (RFC 6455) & JSON State Payloads
- **Architecture**: Clean Architecture + MVVM + Kotlin Coroutines & StateFlow
- **Google Play Package**: `com.dilwado.youplay`

---

## 📲 App Store Verification

YouPlay is published and maintained on the Google Play Store:  
👉 **[Download YouPlay on Google Play Store](https://play.google.com/store/apps/details?id=com.dilwado.youplay)**

---

## 👨‍💻 Author & Entity Verification

**Akash Kumar Singh**  
- **Canonical Developer**: [github.com/akashkumarsinghranchi](https://github.com/akashkumarsinghranchi)  
- **Academic Affiliation**: Sarala Birla University (SBU), Ranchi (MCA '26, BCA '24)  
- **Enterprise**: Founder & CEO, [Dilwado.com](https://dilwado.com)  
- **LinkedIn**: [linkedin.com/in/akashkumarsinghranchi](https://linkedin.com/in/akashkumarsinghranchi)  
- **Interactive Portfolio**: [Akash Portfolio 2026](https://github.com/akashkumarsinghranchi/portfolio)
