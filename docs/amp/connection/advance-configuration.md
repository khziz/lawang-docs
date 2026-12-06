---
description: "Connection Proxy di AMP v3.0 sebagai perantara antara client dan server."
---

# Advance Configuration

**Advance Configuration** adalah sekumpulan pengaturan lanjutan pada AMP (bagian dari Connection & Endpoint) yang berfungsi untuk mengontrol lalu lintas data, keamanan akses lintas domain, batas beban, modifikasi payload/log, serta ketahanan layanan terhadap gangguan. Berikut adalah detail apa saja yang bisa diatur di dalam advance configuration:

![Advanced Configuration HTTP](/assets/images/advanced-configuration-http.png){ .lw-center }

| Setelan | Fungsi |
|---|---|
| **Forwarded request headers** | Header request yang diteruskan, misalnya `Authorization` |
| **Allow response header** | Mengizinkan header tertentu diteruskan ke response |
| **Request timeout** | Waktu maksimum dari memanggil service sampai menerima response |
| **Rate limit** | Jumlah total hit yang diizinkan |
| **Request transformer** | Mengubah request ([lihat Filter](../filter.md)) |
| **Response transformer** | Mengubah response ([lihat Filter](../filter.md)) |
| **Log transformer** | Mengubah isi log request atau response ([lihat Filter](../filter.md)) |
| **Use CORS** | Mengatur CORS (lihat tabel berikut) |

### Pengaturan CORS

![Pengaturan CORS](/assets/images/pengaturan-cors.png){ .lw-center }

| Setelan | Fungsi |
|---|---|
| **Allowed Origins** | Domain yang boleh mengakses dari browser |
| **Max Age Duration** | Lama browser menyimpan hasil pengecekan CORS di cache |
| **Allowed Headers** | Header yang boleh dikirim |
| **Exposed Headers** | Header response yang boleh dibaca di browser |
| **Allow Credentials** | Mengizinkan pengiriman credential seperti session atau cookie |
| **Allow Private Network** | Mengizinkan request dari private network |

### Circuit breaker

![Pengaturan Circuit Breaker](/assets/images/circuit-breaker-settings.png){ .lw-center }

Circuit breaker adalah **sakelar pengaman otomatis**. Ia menghentikan aliran request ke upstream yang sedang bermasalah, error, atau down.

Ada tiga fase:

| Fase | Arti |
|---|---|
| **Closed** | Sehat, request mengalir normal |
| **Open** | Tidak sehat, request dihentikan |
| **Half-Open** | Fase awal pulih setelah tidak sehat |

Pengaturannya:

| Setelan | Fungsi |
|---|---|
| **Max Concurrent Requests** | Jumlah maksimum request bersamaan ke upstream saat fase half-open |
| **Circuit Open Duration** | Waktu sampai Lawang kembali meneruskan request saat fase open. Jika upstream merespons dengan benar, fase berubah menjadi half-open |
| **Monitoring Interval** | Waktu yang dibutuhkan untuk berpindah dari half-open ke closed |
