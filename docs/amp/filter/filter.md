---
description: >-
  Request validation, request transformer, response transformer, dan log
  transformer.
---

# 4 Jenis filter beserta fungsinya

## Langkah - langkah

Setelah login dan masuk ke dashboard console, pilih menu filter. lalu akan muncul 4 sub menu antara lain:

- **Request validation**
- **Request transformer**
- **Response transformer**
- **Log transformer**

![Menu dan sub menu filter](/assets/images/filter.png){ .lw-center }


Pilih salah satu misal request validation, klik create new. Lalu akan diarahkan ke halaman create. Di sini kita diperintahkan untuk mngisini nama filter, dalam kasus ini adalah request validation. Dan membuat script-nya:

![Contoh script filter request validation](/assets/images/filter-request-validation-script.png){ .lw-center }



## Request validation

Berfungsi menangani request (body, headers, queries) agar sesuai persyaratan yang ditentukan. Formatnya mengikuti **JSON Schema**. Untuk contoh validasivalidasi lain yang bisa digunakan, bisa dilihat pada [Tour JSON Schema](https://tour.json-schema.org/)

**Contoh:** wajib mengirim query `startdate` dan `enddate` berformat `YYYY-MM-DD`, masing-masing satu nilai.

```json
{
  "queries": {
    "schema": {
      "type": "object",
      "required": ["startdate", "enddate"],
      "properties": {
        "startdate": {
          "type": "array",
          "minItems": 1,
          "maxItems": 1,
          "items": {
            "type": "string",
            "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
          }
        },
        "enddate": {
          "type": "array",
          "minItems": 1,
          "maxItems": 1,
          "items": {
            "type": "string",
            "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
          }
        }
      }
    },
    "message": "Invalid Parameters",
    "code": 400
  }
}
```

Cara membacanya:

* Kunci `queries` menandakan bagian request yang diperiksa.
* `schema` berisi aturan JSON Schema. Nilai query berbentuk **array**, jadi tipenya `array` dengan `items` bertipe string.
* `required` menyebut field yang wajib ada.
* `message` dan `code` adalah response yang dikirim bila request tidak lolos (di sini `400 Invalid Parameters`).

## Request transformer

Mengubah **body request** sebelum diteruskan. Scriptnya mengikuti format **GJSON**: sebuah array berisi object, tempat tiap pasangan.


### Contoh request asli
```json
{
  "name": "Aditya",
  "age": 25,
  "role": "developer",
  "domisili": {
    "provinsi": "DKI Jakarta",
    "kota": "Canggu",
    "Kelurahan": "Wongsorejo"
  }
}
```


### Contoh script request transformer
```json
[
  {
    "Name": "name",
    "Age": "age",
    "Role": "role",
    "Is_Alive": "!true",
    "Kota": "domisili.*ota",
  }
]
```

### Request final setelah ditransformasi
```json

  {
    "Name": "Aditya",
    "Age": "25",
    "Role": "developer",
    "Is_Alive": "true",
    "Kota": "Canggu",
  }

```

Artinya:

| Pasangan                          | Hasil                                                           |
| --------------------------------- | --------------------------------------------------------------- |
| `"Name": "name"`                  | Field `Name` di hasil diisi dari field `name` pada request      |
| `"Age": "age"`                    | Field `Age` diisi dari `age`                                    |
| `"Role": "role"`                  | Field `Role` diisi dari `role`                                  |
| `"Is_Alive": "!true"` | Awalan `!` berarti meng-harcode value-nya menjadi `true` |
| `"Kota": "domisili.*ota"`         | Field Kota diisi oleh value pada child field `domisili` yaitu `kota`. format penulisan adalah 3 huruf terakhir pada field |


## Response transformer

Mengubah **body response** sebelum dikirim ke konsumen. Scriptnya mengikuti format **GJSON**, sama seperti request transformer. Hanya tersedia pada endpoint **HTTP** (tidak pada database dan JavaScript).

## Log transformer

Mengubah isi **log**, baik log request maupun response (misalnya untuk menyembunyikan data sensitif). Scriptnya mengikuti format **GJSON**.

```json
{
    "request": [
    {
        "Id": "id",
        "Name": "name",
        "Type": "!Gadget",
        "Available": "!true",
        "Stock": "!100",
        "Price": "data.*ice",
        "Color": "data.*lor",
        "Capacity": "data.*city"
    }
],

    "response": [
    {
        "Id": "id",
        "Name": "name",
        "Type": "!Gadget",
        "Available": "!true",
        "Stock": "!100",
        "Price": "data.*ice",
        "Color": "data.*lor",
        "Capacity": "data.*city"
    }
]
}
```