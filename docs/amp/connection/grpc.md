---
description: "Connection gRPC di AMP v3.0 untuk komunikasi antar-service."
---

# gRPC

**gRPC** (Google Remote Procedure Call) adalah framework untuk membuat komunikasi antar-service atau aplikasi melalui jaringan, dengan cara memanggil fungsi di service lain seolah-olah fungsi tersebut ada di aplikasi sendiri. gRPC biasanya hanya bisa diakses oleh service internal lain. Di AMP kita bisa mengubah service dengan protocol gRPC menjadi protocol HTTP agar bisa diakses oleh pihak eksternal.


## Create Connection gRPC

![Tampilan Connection gRPC](/assets/images/grpc-connection.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Nama identitas upstream. Bisa diisi bebas |
| **Host** | Domain atau IP upstream, misalnya `43.134.105.183:50051` |
| **Security Mode** | Ada 2 opsi (Secure vs Insecure) menentukan apakah komunikasi antara API Gateway (Lawang) dan server gRPC tujuan menggunakan enkripsi TLS/SSL atau tidak. Harus sama dengan protokol upstream |
| **Protobuf Definition** | Protobuf Definition berfungsi sebagai "kontrak" atau skema API agar API Gateway (Lawang) mengetahui layanan (service), metode (RPC method), serta struktur data request dan response yang dimiliki oleh server gRPC tujuan. |


## Create endpoint gRPC

![Tampilan Connection gRPC](/assets/images/grpc-endpoint.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Connection type** | Pilih `gRPC` |
| **Connection** | Pilih connection yang sudah dibuat (otomatis difilter ke gRPC) |
| **gRPC Method** | service grpc**asli** bawaan upstream |
| **gRPC Path** | method grpc**asli** bawaan upstream |
| **Access level** | `public`, `private`, atau `user`. Pilih sesuai kebutuhan |
| **HTTP method** | Sesuai yang method upstream yang dipilih: `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |


## Create Service gRPC

![Tampilan Connection gRPC](/assets/images/grpc-service.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Path** | Bebas, ini path yang dilihat konsumen |
| **Connection type** | `gRPC` |
| **Connection** | Connection yang sudah dibuat |
| **Endpoint** | Endpoint yang sudah dibuat |

