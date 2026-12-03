---
description: "Overview DSP (Data Synchronization Platform), scheduler job, dan sinkronisasi data."
---

# DSP: Data Synchronization Platform

DSP adalah platform Lawang untuk **sinkronisasi data** dan **menjalankan job secara manual maupun terjadwal**.

## Peta isi

| Topik | Pembahasan |
|---|---|
| [Komponen-komponen DSP](scheduler-job.md) | Schedule, Job, Agent dan Core |
| [Sinkronisasi data](sinkronisasi.md) | Direct, Upsync, Downsync, serta insert dan upsert |
| [Instalasi & system requirements](instalasi.md) | Spesifikasi, prasyarat, setup awal |
| [Membuat server, schedule, dan job](membuat-job.md) | Langkah di Console |
| [Script job](script-job.md) | Menulis script JavaScript untuk job |
| [Study Case DSP](study-case/README.md) | Contoh kasus dari awal sampai akhir |


## Persamaan DSP dengan AMP

Script job memakai method `$GT` yang sama dengan [Connection JavaScript di AMP](../amp/connection/javascript/README.md), dalam **mode scheduler**. Method khusus scheduler: `$GT.run`, `$GT.parallel`, `$GT.sync`, `$GT.rfc_sync`.
