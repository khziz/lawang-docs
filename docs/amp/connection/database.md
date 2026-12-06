---
description: "Menjadikan query SQL sebagai API lewat Connection Database."
---

# Database


Mengubah **query SQL** menjadi API. Consumer memanggil endpoint HTTP, dan AMP menjalankan query di database yang sudah diintegrasikan.

## 1. Connection database


![Tampilan Connection Database](/assets/images/connection-database.png){ .lw-center }

| Field | Isi |
|---|---|
| **Name** | Bebas. Nama identitas sumber database |
| **Host** | Alamat database, misalnya `localhost:5432`. Parameter tambahan boleh ditulis, misalnya `localhost:5432?sslmode=disable` |
| **Driver** | `PostgreSQL`, `Oracle`, `MySQL`, `XLSX`, `CSV` |
| **Database, username, password** | Sesuai credential database yang akan dikonfigurasi |

{% hint style="info" %}
Jika memilih driver `xlsx` atau `csv`, maka field yang wajib diisi hanya name, dan `root directory`. `root directory` relative terhadap directory storage di server core. contoh:

![Contoh Root Directory XLSX/CSV](/assets/images/root-directory-xlsx-csv.png){ .lw-center }

{% endhint %}


### Test connection
DIgunakan untuk menguji koneksi database terhadap server yang dipilih. di sini setelah db sudah dikonfigurasi, bisa langsung klik button "Test connection", lalu akan muncul opsi target. Target di sini yaitu server-server atau agent-agent yang terintegrasi dengan console. 

![Tampilan Test Connection Database](/assets/images/test-connection-database.png){ .lw-center }


## 2. Endpoint database

![Tampilan Endpoint Database](/assets/images/endpoint-database.png){ .lw-center }

### Keterangan tiap field

| Field | Isi |
|---|---|
| **Connection type** | Pilih `SQL` |
| **Connection** | Pilih connection yang sudah dibuat (otomatis difilter ke SQL) |
| **API Path** | Path bebas, misalnya `/query` |
| **Access level** | `public`, `private`, atau `user` |
| **HTTP method** | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| **Skip activity log** | Tidak mencatat log endpoint ini ke Elasticsearch |

### Menulis query

Kolom query berisi SQL yang dijalankan.

```sql
SELECT * FROM table_name LIMIT 10
```

Untuk memakai **parameter**, tulis dengan format `{nama:tipe}`:

```sql
SELECT * FROM table_name WHERE user_id = {id:int}
```

### Advanced configuration

Endpoint database dapat memakai:

* request timeout
* rate limit
* request transformer
* log transformer
* request validation
* CORS

{% hint style="warning" %}
Endpoint database **tidak** memiliki response transformer.
{% endhint %}

## 3. Service database


![Tampilan Endpoint Database](/assets/images/endpoint-database.png){ .lw-center }

### Keterangan tiap field


| Field | Isi |
|---|---|
| **Path** | Bebas |
| **Connection type** | `SQL` |
| **Connection** | Connection yang sudah dibuat |
| **Endpoint** | Endpoint yang sudah dibuat |

**Contoh:** endpoint `/query` dapat disajikan sebagai service `/db/query`.
