---
description: "Connection GraphQL di AMP v3.0 untuk API berbasis query language."
---

# Proxy

Proxy digunakan untuk meneruskan permintaan (request) ke seluruh service pada sebuah upstream tanpa perlu mendefinisikan endpoint-nya satu per satu.



## Create Connection proxy


![Tampilan Connection graphql](/assets/images/proxy-connection.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Nama identitas upstream. Bisa diisi bebas |
| **Host** | Domain atau IP upstream, misalnya `httpbin.io` |
| **Exposed Path** | Merupakan path yang di-expose sebagai prefix dari endpoint bawaan upstream |
| **Access Level** | Pada proxy, akses level didefinisakn langsung di connection |
| **Protocol** | Protocol disesuaikan upstream. Ada 2 opsi `HTTP` dan `HTTPS` |

## Lanjutan

Pada connection Proxy, tidak diperlukan untuk membuat endpoint dan service. Jadi service dicall dengan aturan
`exposed_path/path_bawaan_upstream`.

Contoh semisal suatu upstream sudah mendefinisikan exposed path adalah `/my-proxy`. Maka:

| Path asli | Path setelah proxy |
|---|---|
| /add/user | /my-proxy/add/user |
| /edit/user | /my-proxy/edit/user |
| /delete/user | /my-proxy/delete/user |
