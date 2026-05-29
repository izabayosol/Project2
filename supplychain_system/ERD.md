# ERD Requirements - Crow's Foot Notation

## Entities and Attributes

1. **Supplier**
   - supplier_id (PK)
   - supplierCode
   - supplierName
   - telephone
   - address
   - email
   - created_at

2. **Shipment**
   - shipment_id (PK)
   - supplier_id (FK)
   - shipmentNumber
   - shipmentDate
   - shipmentStatus
   - destination
   - created_at

3. **Delivery**
   - delivery_id (PK)
   - shipment_id (FK)
   - deliveryCode
   - deliveryDate
   - quantityDelivered
   - deliveryStatus
   - created_at

## Relationships

### 1. Supplier to Shipment
- **Relationship**: A Supplier provides Shipments.
- **Cardinality**: 
  - Supplier (0,N) -------- (1,1) Shipment
  - One Supplier can have zero or many Shipments.
  - One Shipment must belong to exactly one Supplier.
- **Notation**: 
  - Crow's foot (many) on Shipment side.
  - Mandatory one (||) on Supplier side from Shipment perspective.
  - Optional zero-or-many (0<) on Shipment side from Supplier perspective.

### 2. Shipment to Delivery
- **Relationship**: A Shipment results in Deliveries.
- **Cardinality**:
  - Shipment (0,N) -------- (1,1) Delivery
  - One Shipment can have zero or many Deliveries.
  - One Delivery must belong to exactly one Shipment.
- **Notation**:
  - Crow's foot (many) on Delivery side.
  - Mandatory one (||) on Shipment side from Delivery perspective.
  - Optional zero-or-many (0<) on Delivery side from Shipment perspective.

## Diagram (Mermaid)

```mermaid
erDiagram
    SUPPLIER ||--o{ SHIPMENT : provides
    SHIPMENT ||--o{ DELIVERY : results_in

    SUPPLIER {
        int id PK
        string supplierCode
        string supplierName
        string telephone
        string address
        string email
        datetime created_at
    }

    SHIPMENT {
        int id PK
        int supplier_id FK
        string shipmentNumber
        string shipmentDate
        string shipmentStatus
        string destination
        datetime created_at
    }

    DELIVERY {
        int id PK
        int shipment_id FK
        string deliveryCode
        string deliveryDate
        int quantityDelivered
        string deliveryStatus
        datetime created_at
    }
```
