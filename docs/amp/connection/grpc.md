---
description: "Connection gRPC di AMP v3.0 untuk komunikasi antar-service."
---

# gRPC

**gRPC** (Google Remote Procedure Call) adalah framework untuk membuat komunikasi antar-service atau aplikasi melalui jaringan, dengan cara memanggil fungsi di service lain seolah-olah fungsi tersebut ada di aplikasi sendiri.


## 1. Connection gRPC

![Tampilan Connection gRPC](/assets/images/grpc-connection.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Bebas. Nama identitas upstream |
| **Host** | Domain atau IP upstream, misalnya `httpbin.org` |
| **Protocol** | Protocol (Secure vs Insecure) menentukan apakah komunikasi antara API Gateway (Lawang) dan server gRPC tujuan menggunakan enkripsi TLS/SSL atau tidak. Harus sama dengan protokol upstream |
| **Protobuf Definition** | Protobuf Definition berfungsi sebagai "kontrak" atau skema API agar API Gateway (Lawang) mengetahui layanan (service), metode (RPC method), serta struktur data request dan response yang dimiliki oleh server gRPC tujuan. |


## 1. Endpoint gRPC

![Tampilan Connection gRPC](/assets/images/grpc-connection.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Bebas. Nama identitas upstream |
| **Host** | Domain atau IP upstream, misalnya `httpbin.org` |
| **Protocol** | Protocol (Secure vs Insecure) menentukan apakah komunikasi antara API Gateway (Lawang) dan server gRPC tujuan menggunakan enkripsi TLS/SSL atau tidak. Harus sama dengan protokol upstream |
| **Protobuf Definition** | Protobuf Definition berfungsi sebagai "kontrak" atau skema API agar API Gateway (Lawang) mengetahui layanan (service), metode (RPC method), serta struktur data request dan response yang dimiliki oleh server gRPC tujuan. |

## Gambaran penggunaan

Dipakai bila layanan tujuan berkomunikasi dengan gRPC. Core AMP sendiri juga menyediakan alamat gRPC, yang tampil di halaman [Statistics server](../settings.md#statistics-server).

## Konfigurasi

{% hint style="info" %}
Materi sumber saat ini hanya menjelaskan **konsep** connection ini. Langkah pengisian field connection, endpoint, dan service belum tersedia, jadi bagian tersebut perlu dilengkapi setelah materinya ada.
{% endhint %}

Alur umumnya sama dengan connection lain: **Connection → Endpoint → Service**. Lihat [Konsep dasar](../konsep-dasar.md).
