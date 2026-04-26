# 📚 Документация разработки

Централизованный портал технической документации проектов **ПРОТЕЙ Ай-Ти-Инжиниринг**.

---

## 🏗️ Библиотеки

### [PIT Infrastructure](pit-infrastructure/)
Полнофункциональный инфраструктурный NuGet-пакет для .NET 8 приложений.
Единая точка входа — весь production-ready стек.

`.NET 8` · `NuGet` · `C#`

---

## 🏙️ СРУБ

### [API Gateway](api-gateway/)
Динамический API Gateway на базе YARP Reverse Proxy с управлением конфигурацией через REST API, агрегацией Swagger и хранением в PostgreSQL.

`.NET 8` · `PostgreSQL` · `Docker` · `Rabbit MQ` · `YARP`


### [Card System](cardsystem/)
Корпоративная платформа управления карточками: обращения, происшествия, заявки.
CRUD с EAV, версионированием и полным аудитом.

`.NET 8` · `PostgreSQL` · `Docker`

### [BPM Enige](bpm-engine/)
BPM Engine — лёгкий движок оркестрации бизнес-процессов на .NET 8. Автоматизирует многошаговые операции: создание карточек, ожидание внешних событий, маршрутизацию по условиям и публикацию уведомлений.

`.NET 8` · `PostgreSQL` · `Docker` · `Rabbit MQ`

## 🏙️ СРУБ GEO

### [Address Service](address-service/)
Микросервис поиска адресов по данным ГАР (Государственного Адресного Реестра)

`.NET 8` · `PostgreSQL 15` · `Clean Architecture` · `Full-Text Search + trgm`

---

> 🕐 Документация обновляется автоматически при каждом изменении в репозиториях проектов.
> Исходный код портала: [documents/central-docs](https://git.pit.protei.ru/documents/central-docs)
