---
description: "Menghubungkan AMP ke upstream HTTP/HTTPS: connection, endpoint, service."
---

# HTTP



Dipakai untuk meneruskan request ke **upstream HTTP/HTTPS**, misalnya API milik tim lain. Alurnya: buat **connection**, buat **endpoint**, lalu buat **service**.

## 1. Connection HTTP

![Tampilan Connection HTTP](/assets/images/connection-http.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Bebas. Nama identitas upstream |
| **Host** | Domain atau IP upstream, misalnya `httpbin.org` |
| **Protocol** | `HTTP` atau `HTTPS`. Harus sama dengan protokol upstream |

### Authentication

Jika upstream butuh autentikasi, pilih salah satu **tipe**:

| Tipe | Field yang wajib diisi |
|---|---|
| **Basic** | `username`, `password` |
| **Key** | `key name`, `key value` |
| **Key & Token** | `key name`, `key value`, `token name`, `token value` |

**Authentication Location** punya dua opsi: **Header** atau **Queries**. Sesuaikan dengan kebutuhan upstream.

## 2. Endpoint HTTP

![Tampilan Endpoint HTTP](/assets/images/endpoint-http.png){ .lw-center }

| Field | Isi |
|---|---|
| **Connection type** | Pilih `HTTP` |
| **Connection** | Pilih connection yang sudah dibuat (otomatis difilter ke HTTP) |
| **API Path** | Path **asli** bawaan upstream |
| **Access level** | `public`, `private`, atau `user`. Pilih sesuai kebutuhan |
| **HTTP method** | Sesuai upstream: `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| **Skip activity log** | Tidak mencatat log endpoint ini ke Elasticsearch |
| **Follow Redirection** | Jika diaktifkan akan meneruskan request ke direct upstream |


## 3. Service HTTP

![Tampilan Service HTTP](/assets/images/service-http.png){ .lw-center }

| Field | Isi |
|---|---|
| **Path** | Bebas, ini path yang dilihat konsumen |
| **Connection type** | `HTTP` |
| **Connection** | Connection yang sudah dibuat |
| **Endpoint** | Endpoint yang sudah dibuat |

**Contoh:** endpoint `/get` pada upstream `https://httpbin.org` dapat disajikan sebagai service `/http/get`.
