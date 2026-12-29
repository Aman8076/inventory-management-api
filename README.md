# SWYNEX Inventory API

## Project Overview

This project is a simulated Inventory Management REST API built using Node.js and Express.js.

It reads and manages inventory records using a CSV file.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- CSV file storage
- Thunder Client

## Project Structure

```text
swynex-inventory-api/
├── data/
│   ├── original/
│   │   └── practice-data.csv
│   └── working/
│       └── practice-data.csv
├── docs/
│   └── api-contract.md
├── tests/
│   └── validation-test-cases.md
├── server.js
├── package.json
└── README.md
```

## Setup Instructions

1. Install Node.js.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

5. Server runs at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint                | Description          |
| ------ | ----------------------- | -------------------- |
| GET    | /api/stocks             | Retrieve all stocks  |
| GET    | /api/stocks?sku=SKU-001 | Filter stocks by SKU |
| POST   | /api/stocks             | Create a new stock   |
| PATCH  | /api/stocks/:stockId    | Update a stock       |
| DELETE | /api/stocks/:stockId    | Delete a stock       |

## HTTP Status Codes

- 200: Successful request
- 201: Stock created
- 400: Validation error
- 404: Stock not found
- 500: Internal server error

## Validation Rules

- SKU and name are required.
- Quantity must be a non-negative integer.
- Reorder level must be a non-negative integer.
- Role must be owner, requester, or agent.
- PATCH requires valid update fields.

## Data Storage

The project uses a working CSV file:

`data/working/practice-data.csv`

The original dataset is preserved separately in:

`data/original/practice-data.csv`

## Testing

API endpoints and validation cases were tested using Thunder Client.

See `tests/validation-test-cases.md` for test results.

## Assumptions and Limitations

- This is a simulated project using synthetic practice data.
- CSV is used instead of a database.
- Data is stored locally.
- Authentication and authorization are not implemented yet.
- The API is intended for local practice, not production use.
