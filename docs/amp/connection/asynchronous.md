---
description: "Connection Asynchronous di AMP v3.0 untuk mengirim HTTP request otomatis saat event terjadi."
---

# Asynchronous

**Asynchronous** adalah mekanisme agar suatu sistem otomatis mengirim HTTP request ke sistem lain ketika sebuah event terjadi.

## Gambaran penggunaan

Dipakai bila sistem lain perlu diberi tahu secara otomatis ketika sebuah event terjadi.

## 1. Connection Asynchronous

![Tampilan Connection HTTP](/assets/images/connection-http.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Bebas. Nama identitas upstream |
| **Host** | Domain atau IP upstream, misalnya `httpbin.org` |
| **Protocol** | `HTTP` atau `HTTPS`. Harus sama dengan protokol upstream |

## Konfigurasi

{% hint style="info" %}
Materi sumber saat ini hanya menjelaskan **konsep** connection ini. Langkah pengisian field connection, endpoint, dan service belum tersedia, jadi bagian tersebut perlu dilengkapi setelah materinya ada.
{% endhint %}

Alur umumnya sama dengan connection lain: **Connection → Endpoint → Service**. Lihat [Konsep dasar](../konsep-dasar.md).
