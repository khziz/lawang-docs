---
description: "Pengertian scheduler job dan tiga komponennya."
---

# Komponen DSP

**Scheduler job** adalah mekanisme untuk menjalankan tugas atau proses **secara otomatis** pada waktu atau interval tertentu, tanpa perlu dijalankan manual.

## Empat komponen utama

| Komponen  | Keterangan |
|---|---|
| **Schedule** | Tempat mengatur jadwal dijadwalkan, sesuai aturan cron |
| **Job** | Tempat menulis script sinkronisasi |
| **Core** | Core engine melakukan sinkronisasi data secara direct, atau memrintahkan agent untuk upsync maupun downsync |
| **Agent** | Aplikasi pasif yang menunggu perintah dari core untuk menarik atau mengirimkan data |
