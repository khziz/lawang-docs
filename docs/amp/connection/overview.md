---
description: "Semua jenis connection di AMP dan cara konfigurasinya."
---

# Overview connection, endpoint & Service

**Connection** menyimpan informasi tujuan layanan: alamat, protokol, dan autentikasi. Setiap connection kemudian dipakai oleh **endpoint**.

## Semua jenis connection

| Connection | Fungsi | Halaman |
|---|---|---|
| **HTTP** | Meneruskan request ke API HTTP/HTTPS | [Connection HTTP](http.md) |
| **Database** | Menjadikan query SQL sebagai API (PostgreSQL, Oracle, MySQL) | [Connection Database](database.md) |
| **JavaScript** | Menulis logika sendiri dengan script, tanpa upstream | [Connection JavaScript](javascript/README.md) |
| **gRPC** | Komunikasi antar-service lewat remote procedure call | [Connection gRPC](grpc.md) |
| **GraphQL** | API berbasis query language | [Connection GraphQL](graphql.md) |
| **Load Balancer** | Membagi traffic ke beberapa server | [Connection Load Balancer](load-balancer.md) |
| **Proxy** | Perantara antara client dan server | [Connection Proxy](proxy.md) |
| **Asynchronous** | Mengirim HTTP request otomatis saat event terjadi | [Connection Asynchronous](asynchronous.md) |
| **Event-driven** | Proses yang dipicu event | [Connection Event-driven](event-driven.md) |
| **SAP RFC** | Komunikasi dengan SAP lewat SAP RFC Adapter | [Connection SAP RFC](sap-rfc.md) |



## Perbandingan antar connection

| | HTTP | Database | File | JavaScript | gRPC | GraphQL | Load Balancer | Proxy | Asynchronous | Event Driven | SAP RFC |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Endpoint | **Yes** | **Yes** | No | **Yes** | **Yes** | No | **Yes** | No | **Yes** | **Yes** | No |
| Deployable | No | **Yes** | **Yes** | No | No | No | No | No | No | **Yes** | **Yes** |
| Authentication | **Yes** | No | No | No | No | **Yes** | **Yes** | **Yes** | **Yes** | No | No |
| Request transformer | No | No | No | No | No | No | No | **Yes** | No | No | No |
| Log transformer | No | No | No | No | No | **Yes** | No | **Yes** | No | No | No |
| Request validation | No | No | No | No | No | No | No | No | No | No | No |
| Response transformer | No | No | No | No | No | No | No | No | No | No | No |
| Rate limit | No | No | **Yes** | No | No | **Yes** | No | **Yes** | No | No | No |
| Request timeout | No | No | **Yes** | No | No | **Yes** | No | **Yes** | No | No | No |
| CORS | No | No | **Yes** | No | No | **Yes** | No | **Yes** | No | No | No |
| Forwarded headers | No | No | No | No | No | **Yes** | No | **Yes** | No | No | No |
| Response headers | No | No | No | No | No | **Yes** | No | **Yes** | No | No | No |
| Skip log | No | No | No | No | No | **Yes** | No | **Yes** | No | No | No |
| Circuit breaker | **Yes** | No | No | No | No | **Yes** | **Yes** | **Yes** | **Yes** | No | No |
| Follow redirection | No | No | No | No | No | No | No | **Yes** | No | No | No |


## Perbandingan endpoint tiap type connection

| | HTTP | Database | JavaScript | gRPC | Load Balancer | Asynchronous | Event Driven |
|---|---|---|---|---|---|---|---|
| Request transformer | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Log transformer | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Request validation | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Response transformer | Yes | **No** | **No** | Yes | Yes | Yes | Yes |
| Rate limit | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Request timeout | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| CORS | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Forwarded headers | Yes | **No** | **No** | Yes | Yes | Yes | **No** |
| Response headers | Yes | **No** | **No** | **No** | Yes | **No** | **No** |
| Skip log | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Follow redirection | Yes | **No** | **No** | **No** | Yes | **No** | **No** |

## Urutan membuat

1. Buat **connection** (tujuan).
2. Buat **endpoint** (path atau script, access level, HTTP method).
3. Buat **service** (path yang dilihat consumer).

Untuk lebih detailnya bisa dilihat pada [Konsep dasar](../konsep-dasar.md).
