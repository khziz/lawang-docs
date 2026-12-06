# Consumer

Consumer adalah fitur untuk mengatur dan mengelola hak akses setiap consumer yang memakai API yang sudah dikonfigurasi di AMP.

Ada 4 komponen utama:

- **Group**
- **Client**
- **Credential**
- **Grant service**


## 3 level akses endpoint:
| Type | Penjelasan |
|---|---|
| **Public** | Bisa diakses tanpa perlu authentication |
| **Private** | Perlu authentication. Bisa diakses oleh semua client yang terdaftar di AMP |
| **User** | Perlu authentication. Hanya client yang diberi privilage yang bisa akses |

Jika digambarkan maka akan seperti gambar di bawah:
![Consumer](/assets/images/mapping-akses.png){ .lw-center }

### Penjelasan singkat
Endpoint x hanya bisa diakses oleh client A, endpoint y karena private, bisa diakses oleh semua client. Sementara endpoint z hanya bisa diakses oleh client D.

## Pembahasan selanjutnya

1. [Konfigurasi group, client, credential, dan grant service](consumer.md)
2. [Konfigurasi consumer dengan endpoint/service](akses-endpoint.md)