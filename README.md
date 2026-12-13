# WWI-API

## About WWI-API
WWI-API is a .NET 9 RESTful Web API for **Wide World Importers (WWI)**, built on Microsoft's WideWorldImporters sample database. It was developed for COMP268 – Enterprise Application Development 2 (Business Information Systems, Saskatchewan Polytechnic) to simulate a DevOps lifecycle.

The API uses Entity Framework Core and follows a layered architecture:

- **Controllers** expose RESTful endpoints.
- **Services** contain business logic and map entities to DTOs.
- **Repositories** handle data access through the `WideWorldContext` DbContext.

A GitHub Actions workflow automatically restores, builds, format-checks, and publishes the project.

## The Development Team
**Team name:** Team HA

| Member | GitHub | Role |
|---|---|---|
| Chi-Chuang | [@chang861022](https://github.com/chang861022) | Developer |
| Guifen | [@Harper0079](https://github.com/Harper0079) | Operations Specialist |

## Project Vision
Our goal is to develop an Inventory Management Dashboard for warehouse managers at Wide World Importers. The system will help managers monitor stock levels, identify low-stock products, receive reorder recommendations, view supplier information, and track pending purchase orders. By showing incoming stock and expected delivery dates, the system will help managers avoid duplicate orders, reduce stock shortages, improve inventory management, and make better purchasing decisions.

## Current Features
This iteration implements **User Story 1 – Low Inventory Alerts**.

> As a warehouse manager, I want to view low-inventory alerts when product stock levels are low, so that I can restock products before they run out.

**Acceptance criteria**
1. The system displays an alert when a product's stock level falls below its reorder threshold.
2. Each alert shows the product name, current stock quantity, and reorder threshold.
3. Products with stock levels above or equal to their reorder thresholds do not trigger alerts.

**Endpoint**

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/StockItems/low-inventory-alerts` | Returns all stock items whose `QuantityOnHand` is below their `ReorderLevel`. Returns `200 OK` with an empty array when there are no alerts. |

**Data source:** `Warehouse.StockItems` joined with `Warehouse.StockItemHoldings` on `StockItemID`.

**Example response**
```json
[
  { "stockItemId": 86,  "stockItemName": "\"The Gu\" red shirt XML tag t-shirt (White) 5XL", "quantityOnHand": 3,  "reorderLevel": 5 },
  { "stockItemId": 184, "stockItemName": "Shipping carton (Brown) 305x305x305mm",           "quantityOnHand": 38, "reorderLevel": 50 }
]
```

An Angular dashboard in the `frontend` folder consumes this endpoint and displays the alerts.

## Branching Convention
Branches are named by **type and purpose**. All work is merged into `main` through a Pull Request that the other team member reviews and approves.

| Prefix | Used for | Example |
|---|---|---|
| `feature/` | New API or front-end functionality for a user story | `feature/low-inventory-alerts` |
| `ops/` | Pipeline and DevOps configuration | `ops/github-workflow` |

**Workflow**
1. Create a branch from the latest `main`.
2. Commit with messages that reference the task number (for example, `T07 - Implement low-inventory alerts API`).
3. Open a Pull Request into `main` from Visual Studio.
4. The other team member reviews and approves it, and the CI workflow must pass.
5. Merge, then delete the branch.

---

## How To Run This Project
1. Clone the repository and open `WWI.WebAPI.sln` in Visual Studio.
2. In `appsettings.json`, update the `WWIConString` connection string if your SQL Server is not `localhost`.
   If you do not have the WWI database, restore the `.bak` from the [WideWorldImporters sample release](https://github.com/Microsoft/sql-server-samples/releases/tag/wide-world-importers-v1.0).
3. Run the project and go to `/swagger`.
4. Use `/dbtest` to confirm the database connection ("Connected"), then try `GET /api/StockItems/low-inventory-alerts`.