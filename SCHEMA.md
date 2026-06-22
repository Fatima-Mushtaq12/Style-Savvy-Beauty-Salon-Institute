# Data Schema & Power BI Integration
### Maison Lèvre Management Suite — Phase 7 / Module 12

The admin runs on **Firestore** (live) or a seeded in-memory store (demo). The
schema below is intentionally **flat and analytics-friendly** so it maps cleanly
to a relational warehouse and to Power BI.

---

## 1. Firestore collections

Each collection is a top-level Firestore collection; each document id is the row key.

### `customers`
| Field | Type | Notes |
|---|---|---|
| id | string (PK) | document id |
| name | string | |
| phone | string | |
| email | string | |
| totalVisits | number | denormalized count for fast KPIs |
| favoriteService | string | FK-ish → `services.name` |
| lastVisit | date (YYYY-MM-DD) | |
| returning | boolean | true if totalVisits > 1 |
| tags | string[] | e.g. ["VIP"], ["Bride"] |
| createdAt | ISO datetime | |

### `appointments`
| Field | Type | Notes |
|---|---|---|
| id | string (PK) | |
| customerName | string | FK → `customers.name` |
| phone | string | |
| service | string | FK → `services.name` |
| date | date (YYYY-MM-DD) | partition/filter key |
| time | string (HH:mm) | |
| notes | string | |
| status | enum | pending · approved · completed · cancelled · rejected |
| createdAt | ISO datetime | |

### `services`
| Field | Type | Notes |
|---|---|---|
| id | string (PK) | |
| name | string | |
| category | string | |
| price | string | display ("from $120") |
| priceValue | number | numeric for aggregation |
| duration | string | |
| descriptor | string | |
| image | string (url) | |
| active | boolean | visible on site |
| order | number | sort |

### `gallery`
| id (PK) · src (url) · alt · category · size (std/tall/wide) · featured (bool) · order (number) |

### `videos`
| id (PK) · title · platform (instagram/tiktok/facebook) · url · poster (url) · order |
> Only links are stored — never video files.

### `testimonials`
| id (PK) · quote · name · service · photo (url) · rating (1-5) · order |

### `team`
| id (PK) · name · role · experience · specialty · bio · image (url) · order |

### `promotions`
| id (PK) · title · body · discount · startDate (date) · endDate (date) · image (url) · active (bool) |

### `settings` (singleton, id = `main`)
| name · tagline · logo · heroImage · heroHeadline · address · phone · whatsapp · email · hours[] · social{} |

### `metrics` (singleton, id = `main`)
Pre-aggregated analytics series (visitors, trends, funnel). In production these
are populated by your analytics pipeline (GA4 export / event logging).

---

## 2. Power BI–friendly relational model

For reporting, project the collections into a **star schema**. Firestore →
warehouse via the official **Firebase Extension "Stream Firestore to BigQuery"**,
then connect Power BI to BigQuery (native connector). The analytics-friendly
shape means little transformation is needed.

```
                         ┌────────────────────┐
                         │   DimDate           │
                         │  date_key (PK)      │
                         │  day, week, month,  │
                         │  quarter, year      │
                         └─────────┬───────────┘
                                   │
        ┌────────────────┐        ▼          ┌────────────────┐
        │ DimCustomer    │   ┌──────────────┐│ DimService     │
        │ customer_id PK │◀──│ FactAppointment──▶ service_id PK│
        │ name, tags,    │   │ appointment_id│ │ name, category│
        │ returning      │   │ customer_id FK│ │ price_value   │
        └────────────────┘   │ service_id FK │ └────────────────┘
                             │ date_key FK   │
                             │ status        │
                             │ created_at    │
                             └──────┬────────┘
                                    │
                             ┌──────▼────────┐
                             │ FactWebEvent  │  (optional, from GA4)
                             │ event_id PK   │
                             │ date_key FK   │
                             │ type (visit / │
                             │ whatsapp_click│
                             │ / form_submit)│
                             └───────────────┘
```

**Fact tables**
- `FactAppointment` — one row per appointment. Measures: count, completion rate, revenue (`join DimService.price_value`).
- `FactWebEvent` — one row per tracked web event (visit, whatsapp_click, form_submit) for funnel & conversion analysis.

**Dimensions**
- `DimDate` — standard date dimension (drives all time-series visuals).
- `DimCustomer` — slice by new/returning, tags (VIP/Bride).
- `DimService` — slice by service & category; carries `price_value` for revenue.

**Recommended Power BI measures (DAX sketch)**
```
Total Appointments   = COUNTROWS(FactAppointment)
Completion Rate      = DIVIDE(CALCULATE([Total Appointments], FactAppointment[status]="completed"), [Total Appointments])
Est. Revenue         = SUMX(FactAppointment, RELATED(DimService[price_value]))
Returning %          = DIVIDE(CALCULATE(DISTINCTCOUNT(FactAppointment[customer_id]), DimCustomer[returning]=TRUE), DISTINCTCOUNT(FactAppointment[customer_id]))
WhatsApp CTR         = DIVIDE(CALCULATE(COUNTROWS(FactWebEvent), FactWebEvent[type]="whatsapp_click"), CALCULATE(COUNTROWS(FactWebEvent), FactWebEvent[type]="visit"))
```

---

## 3. Pipeline to Power BI (recommended)
1. Firestore collections (this app writes here).
2. Install Firebase Extension **"Stream Collections to BigQuery"** for `appointments`, `customers`, `services` (and your event log).
3. In BigQuery, create the `Dim*`/`Fact*` views above with simple SQL.
4. Power BI Desktop → **Get Data → BigQuery** → load the views → build the star schema relationships → publish to the Power BI Service with scheduled refresh.

Because every collection already stores numeric keys (`priceValue`), enums
(`status`, `platform`), and ISO dates, no schema rework is required to report on it.
