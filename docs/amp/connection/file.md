---
description: "Connection GraphQL di AMP v3.0 untuk API berbasis query language."
---

# File

Proxy digunakan untuk meneruskan permintaan (request) ke seluruh service pada sebuah upstream tanpa perlu mendefinisikan endpoint-nya satu per satu.



## Create Connection file

Pada connection file memiliki 3 protocol, tiap protocol memiliki cara konfigirasi yang berbeda.

##Protocol File
Pada protocol file, lokasi file berada di dalam direcotry storage core

![Tampilan Connection file](/assets/images/file-file.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Nama bisa diisi bebas |
| **Protocol** | Pilih opsi File |
| **Root directory** | Alamat tempat kita menyimpan file, misal di directory storage kita membuat folder baru bernama `rahasia`, maka root directory bisa diisi `/rahasia` |
| **Exposed path** | Merupakan path yang terekspos dan yang dihit oleh consumer |

### Cara akses file dengan protocol file

Semisal kita memasukkan exposed path `/file-rahasia`, maka kita bisa akses file dengan cara hit `/file-rahasia/nama-file.pdf`


##Protocol SFTP


![Tampilan Connection file - sftp](/assets/images/file-sftp.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Nama bisa diisi bebas |
| **Protocol** | Pilih opsi File |
| **Domain** | Merupakan host dari SFTP |
| **Exposed path** | Merupakan path yang terekspos dan yang dihit oleh consumer |
| **Username** | Username SFTP |
| **Password** | Password SFTP |

### Cara akses file dengan protocol SFTP

Semisal kita memasukkan exposed path `/file-rahasia`, maka kita bisa akses file dengan cara hit `/file-rahasia/path-ke-file/nama-file.pdf`

##Protocol S3


![Tampilan Connection graphql](/assets/images/file-s3.png){ .lw-center }

### Keterangan

| Field | Isi |
|---|---|
| **Name** | Nama bisa diisi bebas |
| **Protocol** | Pilih opsi File |
| **Domain** | Merupakan host dari SFTP |
| **Exposed path** | Merupakan path yang terekspos dan yang dihit oleh consumer |
| **Bucket** | Name bucket pada S3 yang berisi file kita |
| **Api Key** | Api Kry S3 |
| **Token** | Token S3 |

### Cara akses file dengan protocol S3

Semisal kita memasukkan exposed path `/file-rahasia`, maka kita bisa akses file dengan cara hit `/file-rahasia/path-ke-file/nama-file.pdf`
