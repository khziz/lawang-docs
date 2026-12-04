# Lawang — Port & Arah Koneksi

Panah menunjukkan arah koneksi dibuka (dari → ke).

## Diagram

![Port](/assets/images/port.png){ .lw-center }

## Detail koneksi

| No | Dari | Ke | Port | Protokol | Deskripsi |
|---|---|---|---|---|---|
| 1 | Consumer | Core | 2727 | HTTP | Request API consumer yang diproses gateway |
| 2 | Browser | Console | 3737 | HTTP | Akses UI admin dan REST API Console; dashboard Kibana diakses lewat Console |
| 3 | Core | Console | 5757 | gRPC | Fetch konfigurasi saat startup; otorisasi dan debit saldo per request |
| 4 | Console | Core | 9999 | gRPC | Push konfigurasi (endpoint, upstream, secret, credential); tes koneksi; trigger job |
| 5 | Core | Upstream | sesuai upstream | HTTP / DB | Forward request ke layanan tujuan |
| 6 | Core | Elasticsearch | 9200 | HTTPS | Tulis activity log per request |
| 7 | Console | Elasticsearch | 9200 | HTTPS | Query hasil request untuk API integrasi mitra |
| 8 | Console | Kibana | 5601 | HTTP | Reverse proxy ke dashboard Kibana |
| 9 | Console | PostgreSQL | 5432 | TCP | Penyimpanan konfigurasi, saldo, dan audit |
| 10 | Kibana | Elasticsearch | 9200 | HTTPS | Data source dashboard |

## Ringkasan per server

| Server | Inbound | Outbound |
|---|---|---|
| Lawang Core | 2727 (dari consumer), 9999 (dari Console) | 5757 ke Console, 9200 ke Elasticsearch, port upstream |
| Lawang Console | 3737 (dari admin), 5757 (dari Core) | 9999 ke Core, 5432 ke PostgreSQL, 9200 ke Elasticsearch, 5601 ke Kibana |
| Kibana | 5601 (dari Console) | 9200 ke Elasticsearch |
| Elasticsearch | 9200 (dari Core, Console, Kibana) | – |
| PostgreSQL | 5432 (dari Console) | – |