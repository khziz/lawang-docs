# Hash, enkripsi, & signing

**Mode:** gateway dan scheduler (G+S) untuk semua method di halaman ini.

## 1. Memilih method

| Kebutuhan | Method |
| --- | --- |
| Sidik jari data (hash) | [`md5`, `sha256`](#hash) |
| Bukti pesan tidak berubah (kunci bersama) | [`hmac256`, `hmac512`](#hmac) |
| Menyembunyikan data yang bisa dibuka lagi | [`encrypt`, `decrypt`](#enkripsi-dan-dekripsi) |
| Tanda tangan digital RSA | [`sha256_signing`, `sha256_verify`](#tanda-tangan-rsa) |
| Token login/akses | [`jwtrs256_signing`, `jwtrs256_verify`](#jwt-rs256) |

## Hash

```js
$GT.md5(value)
$GT.sha256(value)
```

| Parameter | Keterangan |
| --- | --- |
| `value` | Diubah ke string, lalu byte UTF-8. Tanpa argumen melempar error |

**Hasil:** string digest heksadesimal huruf kecil.

{% hint style="warning" %}
Object langsung menjadi teks `"[object Object]"`. Untuk hash JSON, gunakan `JSON.stringify` dulu.
{% endhint %}

```js
$GT.sha256('Halo');
$GT.sha256(JSON.stringify({id: 7}));
$GT.md5(123);   // sama dengan '123'
```

## HMAC

```js
$GT.hmac256(message, key, base64?)
$GT.hmac512(message, key)
```

| Method | Hasil |
| --- | --- |
| `hmac256` | **Hex huruf kecil** (default). **Base64 standar** jika argumen ketiga truthy |
| `hmac512` | **Selalu Base64 standar**. Tidak ada opsi hex |

**Perlu diperhatikan**

* `message` dan `key` diubah ke string.
* Mode Base64 pada `hmac256` hanya dibaca bila memakai **tepat tiga argumen**. Dengan empat atau lebih argumen, hasil kembali hex.

```js
$GT.hmac256('pesan', 'kunci-contoh');          // hex
$GT.hmac256('pesan', 'kunci-contoh', true);    // Base64
$GT.hmac512('pesan', 'kunci-contoh');          // Base64
```

## Enkripsi dan dekripsi

```js
$GT.encrypt(secretName, plaintext)
$GT.decrypt(secretName, ciphertext)
```

| Parameter | Keterangan |
| --- | --- |
| `secretName` | **Nama** Gunakan nama secret yang **sama** untuk `encrypt` dan `decrypt` |
| `plaintext` | Diubah ke string |
| `ciphertext` | Base64 tanpa padding hasil `encrypt` |

**Hasil**

* `encrypt`: ciphertext Base64 standar **tanpa padding**.
* `decrypt`: string plaintext.

**Perlu diperhatikan**

* Secret bisa memakai encryptor software atau HSM sesuai konfigurasi.
* Secret tidak tersedia, Base64 rusak, atau kegagalan HSM melempar error.
* Pada encryptor software, perilaku ciphertext tidak valid mengikuti encryptor itu sendiri. Ini bukan jaminan validasi autentikasi.

```js
const cipher = $GT.encrypt('app-secret', JSON.stringify({id: 7}));
const data = JSON.parse($GT.decrypt('app-secret', cipher));
```

## Tanda tangan RSA

```js
$GT.sha256_signing(message, privateKeyPem)
$GT.sha256_verify(signature, message, publicKeyPem)
```

| Method | Parameter | Hasil |
| --- | --- | --- |
| `sha256_signing` | `message`: string. `privateKeyPem`: kunci privat RSA format **PKCS#8** (`BEGIN PRIVATE KEY`) | Signature Base64 standar |
| `sha256_verify` | `signature`: Base64 standar. `message`: pesan asli. `publicKeyPem`: kunci publik format **PKIX** (`BEGIN PUBLIC KEY`) | `true` atau `false` |

**Perlu diperhatikan**

* Algoritma: SHA-256 dengan **RSA PKCS#1 v1.5** (bukan RSA-PSS).
* Kunci privat format PKCS#1 **tidak diterima**.
* Urutan argumen `sha256_verify`: **signature dulu**, baru message.
* Pesan harus identik byte demi byte.
* Kunci, PEM, atau Base64 yang tidak valid **melempar error**, bukan `false`.

```js
// privateKeyPem dan publicKeyPem disediakan oleh script/konfigurasi Anda
const signature = $GT.sha256_signing('pesan', privateKeyPem);
const valid = $GT.sha256_verify(signature, 'pesan', publicKeyPem);   // true
```

## JWT RS256

```js
$GT.jwtrs256_signing(claims, privateKeyPem)
$GT.jwtrs256_verify(token, publicKeyPem)
```

| Method | Parameter | Hasil |
| --- | --- | --- |
| `jwtrs256_signing` | `claims`: **object** claim JWT (bukan string JSON). `privateKeyPem`: kunci privat RSA PKCS#1 atau PKCS#8 | String token JWT |
| `jwtrs256_verify` | `token`: string JWT. `publicKeyPem`: kunci publik RSA | **String JSON** claims, jadi gunakan `JSON.parse` |

**Perlu diperhatikan**

* `jwtrs256_signing` **tidak** menambahkan `exp`, `iss`, atau `aud` otomatis. Tulis sendiri. Claim waktu (`exp`, `iat`) memakai Unix timestamp dalam **detik**.
* `jwtrs256_verify` **tidak** memeriksa `iss` atau `aud`. Periksa sendiri setelah `JSON.parse`.
* `jwtrs256_verify` menerima keluarga RSA, tidak terbatas pada RS256. Validasi claim waktu mengikuti parser JWT.
* Kegagalan parse/validasi umumnya melempar error. Cabang token tidak valid tanpa error menghasilkan `undefined`.

```js
const now = Math.floor(Date.now() / 1000);
const token = $GT.jwtrs256_signing({
  sub: 'user-7', iat: now, exp: now + 300,
  iss: 'example-app', aud: 'example-api'
}, privateKeyPem);

const claims = JSON.parse($GT.jwtrs256_verify(token, publicKeyPem));
if (claims.iss !== 'example-app') { throw 'issuer tidak sesuai'; }
```
