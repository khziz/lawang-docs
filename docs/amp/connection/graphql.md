---
description: "Connection GraphQL di AMP v3.0 untuk API berbasis query language."
---

# GraphQL

**GraphQL** adalah query language dan runtime untuk API yang memungkinkan client meminta data yang benar-benar dibutuhkan, tidak lebih dan tidak kurang. Dipakai bila layanan tujuan menyediakan API GraphQL.


## Create Connection GraphQL

![Tampilan Connection graphql](/assets/images/graphql-connection.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Nama identitas upstream. Bisa diisi bebas |
| **Host** | Domain atau IP upstream, misalnya `rickandmortyapi.com/graphql` |
| **Exposed Path** | Pada graphql exposed path langsung didefiniskan di connection. Contoh value `/graphql-morty` |
| **Access Level** | Pada graphql, akses level didefinisakn langsung di connection |
| **HTTP Method** | Method secara default hanya bisa memilih `POST` |
| **Protocol** | Protocol disesuaikan upstream. Ada 2 opsi `HTTP` dan `HTTPS` |

## Lanjutan

Pada connection graphQL, tidak diperlukan untuk membuat endpoint dan service. Service bisa langsung di-call lewat exposed path yang sudah didefinisikan.
