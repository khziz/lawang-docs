---
description: "Tiga konsep inti AMP, yaitu Connection, Endpoint, dan Service."
---

# Konsep dasar: Connection, Endpoint, Service

![Konsep dasar Connection, Endpoint, Service](/assets/images/konsep-dasar.png){ .lw-center }

Untuk menyajikan sebuah layanan lewat AMP, minimal harus setup 3 hal ini secara berurutan.

```text
 CONNECTION  →  ENDPOINT   →  SERVICE
 (Upstream/backend)      (path asli)    (path yang dilihat consumer)
```

| Konsep | Arti | Contoh |
|---|---|---|
| **Connection** | Alamat layanan tujuan (upstream) | HTTPS: `https://httpbin.org`. Database: `your-db-ip:5432` |
| **Endpoint** | Path **bawaan** upstream (atau path bebas untuk database dan JavaScript) | `/get`, `/post`, `/query` |
| **Service** | Path **hasil modifikasi AMP** yang dilihat consumer | `/get` → `/http/get`, `/post` → `/http/post`, `/query` → `/db/query` |

## Jenis connection

| Jenis | Fungsinya | Halaman |
|---|---|---|
| HTTP | Meneruskan request ke API lain | [Connection HTTP](connection/http.md) |
| Database (SQL) | Menjadikan query SQL sebagai API | [Connection Database](connection/database.md) |
| JavaScript | Membuat endpoint dengan script, tanpa upstream | [Connection JavaScript](connection/javascript/README.md) |
| **gRPC** | Komunikasi antar-service lewat remote procedure call | [Connection gRPC](grpc.md) |
| **GraphQL** | API berbasis query language | [Connection GraphQL](graphql.md) |
| **Load Balancer** | Membagi traffic ke beberapa server | [Connection Load Balancer](load-balancer.md) |
| **Proxy** | Perantara antara client dan server | [Connection Proxy](proxy.md) |
| **Asynchronous** | Mengirim HTTP request otomatis saat event terjadi | [Connection Asynchronous](asynchronous.md) |
| **Event-driven** | Proses yang dipicu event | [Connection Event-driven](event-driven.md) |
| **SAP RFC** | Komunikasi dengan SAP lewat SAP RFC Adapter | [Connection SAP RFC](sap-rfc.md) |
