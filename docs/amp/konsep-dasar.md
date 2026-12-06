---
description: "Tiga konsep inti AMP, yaitu Connection, Endpoint, dan Service."
---

# Konsep dasar

## Pengenalan dashboard AMP

![Pengenalan dashboard Lawang](/assets/images/pengenalan-dashboard-lawang.png){ .lw-center }

![Dashboard AMP](/assets/images/dashboard-amp.png){ .lw-center }

Seperti bisa dilihat di gambar, dashboard lawang memiliki banyak sekali fitur-fitur yang menunjang untuk mangelola API. Setelah login, kita akan langsung diarahkan ke halaman dashboard. Dashboard tersebur merupakan dashboard kibana yang berguna untuk monitoring request-request yang masuk ke AMP.

## Dasar konfigurasi antara upstream dengan AMP

Dari semua fitur-fitur yang tersedia, untuk permulaan kita bisa mulai dari 3 menu berikut: Connection, Endpoint, Service

![Konsep dasar Connection, Endpoint, Service](/assets/images/konsep-dasar.png){ .lw-center }

Untuk menyajikan sebuah layanan lewat AMP, minimal harus setup 3 hal ini secara berurutan.

![flow](/assets/images/connection_endpoint_service_flow.png){ .lw-center }

| Konsep | Arti | Contoh |
|---|---|---|
| **Connection** | Alamat layanan tujuan (upstream) | HTTP: `https://httpbin.org`. Database: `your-db-ip:5432` |
| **Endpoint** | Path **bawaan** upstream (atau path bebas untuk database dan JavaScript) | `/get`, `/post`, `/query` |
| **Service** | Path **hasil modifikasi AMP** yang dihit consumer | `/get` → `/http/get`, `/post` → `/http/post`, `/query` → `/db/query` |

## Jenis connection

| Jenis | Fungsinya | Halaman |
|---|---|---|
| **HTTP** | Meneruskan request ke API lain | [Connection HTTP](connection/http.md) |
| **Database (SQL)** | Menjadikan query SQL sebagai API | [Connection Database](connection/database.md) |
| **JavaScript** | Membuat API sendiri dengan logic javascript | [Connection JavaScript](connection/javascript/README.md) |
| **File** | Mengintegrasikan source dari lokal, maupun external (SFTP, S3) | [Connection FIle](file.md) |
| **gRPC** | Komunikasi antar-service lewat remote procedure call | [Connection gRPC](grpc.md) |
| **GraphQL** | API berbasis query language | [Connection GraphQL](graphql.md) |
| **Load Balancer** | Membagi traffic ke beberapa server | [Connection Load Balancer](load-balancer.md) |
| **Proxy** | Perantara antara client dan server | [Connection Proxy](proxy.md) |
| **Asynchronous** | Mengirim HTTP request otomatis saat event terjadi | [Connection Asynchronous](asynchronous.md) |
| **Event-driven** | Proses yang dipicu event | [Connection Event-driven](event-driven.md) |
| **SAP RFC** | Komunikasi dengan SAP lewat SAP RFC Adapter | [Connection SAP RFC](sap-rfc.md) |

## Lanjutan
Setelah itu kita bisa lanjut untuk: Mengatur permission atau hak akses dengan fitur [Consumer](consumer.md  ) atau memodifikasi request dan response serta membuat handling validasi request dengan fitur [Filter](filter.md)
