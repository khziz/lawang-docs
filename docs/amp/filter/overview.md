# Filter

Filter digunakan untuk memeriksa atau mengubah request dan response. ada 4 macam filter beserta fungsinya sebagain berikut:

| Filter                   | Fungsi                                                    | Format      |
| ------------------------ | --------------------------------------------------------- | ----------- |
| **Request validation**   | Memastikan request (body, headers, queries) sesuai aturan | JSON Schema |
| **Request transformer**  | Mengubah body request agar sesuai kebutuhan               | GJSON |
| **Response transformer** | Mengubah body response agar sesuai kebutuhan              | GJSON |
| **Log transformer**      | Mengubah isi log, baik request maupun response            | GJSON |

## Filter pada connection

Tidak semua connection bisa dipasang filter berikut adalah daftarnya:

| Connection | Request transformer | Log transformer | Request validation | Response transformer |
|---|---|---|---|---|
| HTTP | No | No | No | No |
| Database | No | No | No | No |
| File | No | No | No | No |
| JavaScript | No | No | No | No |
| gRPC | No | No | No | No |
| GraphQL | No | **Yes** | No | No |
| Load Balancer | No | No | No | No |
| Proxy | **Yes** | **Yes** | No | No |
| Asynchronous | No | No | No | No |
| Event Driven | No | No | No | No |
| SAP RFC | No | No | No | No |


## Filter pada endpoint

Tidak semua endpoint bisa dipasang filter berikut adalah daftarnya:

| Endpoint | Request transformer | Log transformer | Request validation | Response transformer |
|---|---|---|---|---|
| HTTP | Yes | Yes | Yes | Yes |
| Database | Yes | Yes | Yes | **No** |
| JavaScript | Yes | Yes | Yes | **No** |
| gRPC | Yes | Yes | Yes | Yes |
| Load Balancer | Yes | Yes | Yes | Yes |
| Asynchronous | Yes | Yes | Yes | Yes |
| Event Driven | Yes | Yes | Yes | Yes |
