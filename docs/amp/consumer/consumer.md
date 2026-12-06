---
description: "Mengatur siapa yang boleh memanggil API: group, client, credential, grant service."
---

# Group, Client, Credential & Grant Service

Consumer adalah fitur dimana kita bisa mengatur dan mengelola hak akses pada tiap-tiap consumer yang consume APi yang sudah dikonfigurasikan dengan AMP. Ada 4 komponen utama consumer yaitu: group, client, credential, dan grant service

## Alur konfigurasi

Alur untuk konfigurasi adalah dari membuat group, lalu client, lalu membuat credential

![Consumer](/assets/images/consumer-flow.png){ .lw-center }


## 1. Group

Kelompok besar, misalnya satu perusahaan atau departemen. Cara membuatnya masuk ke menu consumer lalu pilih sub menu Group. Setelah itu klik tombol "Create New".


![Group](/assets/images/group.png){ .lw-center }

### Penjelasan

| Field | Isi |
|---|---|
| **Name** | Bebas, sesuai kebutuhan |

## 2. Client

Satu group dapat memiliki **lebih dari satu** client. Cara membuatnya, beralih ke sub menu client, lalu klik tombol create new.

![Group](/assets/images/client.png){ .lw-center }

### Penjelasan

| Field | Isi |
|---|---|
| **Group** | Pilih group yang sudah dibuat |
| **Name** | Bebas, misalnya `FINANCE` |

## 3. Credential

Credential yang dipakai client untuk authentication. Cara membuatnya, beralih ke sub menu credential, lalu klik tombol create new.

![Group](/assets/images/credential.png){ .lw-center }

### Penjelasan

| Field | Isi |
|---|---|
| **Tipe** | `Basic`, `API Key`, atau `OAuth2` |
| **Whitelist IP** | Daftar IP yang diizinkan |
| **Tanggal expired** | Batas berlaku credential |

Satu client dapat memiliki beberapa credential.

## 4. Grant service

Berfungsi untuk **mem-whitelist endpoint** pada client tertentu.

![Group](/assets/images/grant.png){ .lw-center }

### Penjelasan

| Field | Isi |
|---|---|
| **Client** | Menentukan client yang akan diberi akses |
| **Filter by type** | Memfilter endpoint/service by type connection |
| **Filter by connection** | Memfilter by connection |
| **List of endpoint** | List endpoint bertipe akses user |

{% hint style="warning" %}
Hanya endpoint bertipe **user** yang bisa dimasukkan ke grant service.
{% endhint %}

## Struktur group, client, dan credential

```text
 GROUP 1
  ├─ client A
  │    ├─ credential-1
  │    ├─ credential-2
  │    └─ credential-3
  └─ client B
       ├─ credential-1
       ├─ credential-2
       └─ credential-3
  
  GROUP 2
  ├─ client C
  │    ├─ credential-1
  │    ├─ credential-2
  │    └─ credential-3
  └─ client D
       ├─ credential-1
       ├─ credential-2
       └─ credential-3
```

Dalam satu group ada beberapa client, dan setiap client punya beberapa credential.
