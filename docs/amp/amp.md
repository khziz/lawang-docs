---
description: "Overview AMP (API Gateway Management Platform) v3.0 dan peta isi bagian AMP."
---

# AMP: API Gateway Management Platform

**AMP (API Management Platform)** merupakan platform API Gateway yang dirancang untuk menyediakan pengelolaan, pengamanan, pemantauan, serta pengendalian lalu lintas API secara terpusat dan terintegrasi. Saat ini, AMP telah mencapai versi terbaru, yaitu **AMP v3.0**, yang menghadirkan pengembangan dan penyempurnaan fitur untuk mendukung kebutuhan manajemen API secara lebih optimal.

## Peta isi

| Bagian | Isinya |
|---|---|
| [Apa itu API gateway?](api-gateway.md) | Pengertian dan fungsi gateway |
| [Architecture & system requirements](arsitektur.md) | Komponen AMP, spesifikasi, software |
| [Konsep dasar](konsep-dasar.md) | Alur: Connection → Endpoint → Service |
| **Connection** | |
| ↳ [Overview Connection](connection/README.md) | Semua jenis connection |
| ↳ [Connection HTTP](connection/http.md) | Meneruskan request ke upstream HTTP |
| ↳ [Connection Database](connection/database.md) | Mengubah query SQL menjadi API |
| ↳ [Connection JavaScript](connection/javascript/README.md) | Membuat endpoint dengan script |
| ↳ [Method JavaScript](connection/javascript/methods/README.md) | Kumpulan method `$GT` untuk script |
| ↳ [gRPC](connection/grpc.md) · [GraphQL](connection/graphql.md) · [Load Balancer](connection/load-balancer.md) · [Proxy](connection/proxy.md) · [Asynchronous](connection/asynchronous.md) · [Event-driven](connection/event-driven.md) · [SAP RFC](connection/sap-rfc.md) | Connection lain di AMP |
| [Filter](filter.md) | Validation dan transformer untuk request, response, log |
| [Consumer](consumer.md) | Group, client, credential, grant service |
| [Settings](settings.md) | WAF, statistics server, general configs |
| [Study Case AMP](study-case/README.md) | Contoh kasus dari awal sampai akhir |