# Auth App — Sign UP / Sign IN

## İşə salmaq

```bash
docker compose up -d --build
```

## Açılacaq portlar

| Servis   | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:3000        |
| API      | http://localhost:8080/swagger |
| MSSQL    | localhost:1433               |

## API Endpointləri

| Method | URL            | Təsvir      |
|--------|----------------|-------------|
| POST   | /auth/register | Qeydiyyat   |
| POST   | /auth/login    | Giriş       |

## Dayandırmaq

```bash
docker compose down
```

## Məlumatları silmək

```bash
docker compose down -v
```
