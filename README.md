# Inventory Management REST API

## Project Overview

A simulated Inventory Management REST API built using Node.js and Express.js.

The API reads and manages stock records using a CSV file. This project uses fictional practice data for backend development and API testing.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Express.js REST API
- CSV file storage
- Thunder Client
- Git and GitHub

## Project Structure

```text
inventory-management-api/
├── data/
│   ├── original/
│   │   └── practice-data.csv
│   └── working/
│       └── practice-data.csv
├── docs/
│   └── api-contract.md
├── tests/
│   └── validation-test-cases.md
├── evidence/
│   ├── 01-get-all-stocks.png
│   ├── 02-post-create-stock.png
│   ├── 03-patch-update-stock.png
│   ├── 04-delete-stock.png
│   └── 05-validation-error.png
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Setup Instructions

1. Install Node.js.
2. Clone or download this repository.
3. Open the project folder in VS Code.
4. Install dependencies:

```bash
npm install
```

5. Start the server:

```bash
node server.js
```

6. Open:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint                  | Description           | Success Status |
| ------ | ------------------------- | --------------------- | -------------- |
| GET    | `/api/stocks`             | Retrieve all stocks   | 200            |
| GET    | `/api/stocks?sku=SKU-001` | Filter stocks by SKU  | 200            |
| POST   | `/api/stocks`             | Create a stock record | 201            |
| PATCH  | `/api/stocks/:stockId`    | Update a stock record | 200            |
| DELETE | `/api/stocks/:stockId`    | Delete a stock record | 200            |

## HTTP Status Codes

- 200: Successful request
- 201: Resource created
- 400: Invalid request or validation error
- 404: Stock record not found
- 500: Internal server error

## Validation Rules

- SKU and name are required.
- Quantity must be a non-negative integer.
- Reorder level must be a non-negative integer.
- Role must be `owner`, `requester`, or `agent`.
- PATCH requests must contain valid update fields.

## Data Storage and Workflow

- The supplied original CSV is preserved in `data/original/`.
- A separate working copy is maintained in `data/working/`.
- The API reads and modifies the working CSV.
- Synthetic test records are used for API testing.
- Generated `stockId` values identify individual records because SKU values may repeat.

## Testing and Evidence

API requests and validation cases were tested using Thunder Client.

- Test report: `tests/validation-test-cases.md`
- API contract: `docs/api-contract.md`
- Screenshots: `evidence/`

## Assumptions and Limitations

- This is a simulated project using fictional practice data.
- CSV is used for storage instead of a database.
- Data is stored locally.
- Authentication and authorization are not included in this Task 1 implementation.
- The application is intended for local practice, not production use.

## Repository

GitHub: https://github.com/Aman8076/inventory-management-api
