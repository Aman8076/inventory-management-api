# Inventory API Contract

## 1. Project Overview

- **Project Name:** Inventory API
- **Internship:** SWYNEX Technologies
- **Task:** Task 01 - Specify Endpoints
- **Project Type:** Simulated Inventory API

## 2. Objective

The objective of this project is to define REST API endpoints for managing inventory stock records.

The API will support retrieving, creating and updating stock records.

## 3. Input Dataset

- **File:** practice-data.csv
- **Total Records:** 24
- **Total Fields:** 5

### Dataset Fields

| Field         | Description                |
| ------------- | -------------------------- |
| sku           | Product stock keeping unit |
| name          | Product name               |
| quantity      | Available stock quantity   |
| reorder_level | Minimum stock threshold    |
| role          | User role                  |

### Dataset Observations

- The dataset contains 24 records.
- There are 8 distinct SKU values.
- Each SKU appears 3 times.
- SKU is not unique in the supplied dataset.
- The role values are owner, requester and agent.

## 4. API Endpoints Overview

| HTTP Method | Endpoint             | Purpose                         |
| ----------- | -------------------- | ------------------------------- |
| GET         | /api/stocks          | Retrieve stock records          |
| POST        | /api/stocks          | Create a new stock record       |
| PATCH       | /api/stocks/:stockId | Update an existing stock record |

## 5. Endpoint Specifications

### 5.1 GET - Retrieve Stock Records

- **Method:** GET
- **Endpoint:** `/api/stocks`
- **Purpose:** Retrieve all stock records.
- **Query Parameter:** `sku` (optional)
- **Filtering:** If a SKU is provided, return all matching stock records.
- **Success Status:** 200 OK
- **Error Status:** 500 Internal Server Error

**Example Request:**

`GET /api/stocks?sku=SKU-002`

This request retrieves all records matching SKU-002.

### 5.2 POST - Create Stock Record

- **Method:** POST
- **Endpoint:** `/api/stocks`
- **Purpose:** Create a new stock record.

**Required Request Body:**

```json
{
  "sku": "SKU-009",
  "name": "Sample New",
  "quantity": 10,
  "reorder_level": 5,
  "role": "owner"
}
```

- **Success Status:** 201 Created
- **Error Status:** 400 Bad Request

A unique stockId will be generated for the newly created record.

### 5.3 PATCH - Update Stock Record

- **Method:** PATCH
- **Endpoint:** `/api/stocks/:stockId`
- **Purpose:** Update an existing stock record.

**Request Body:**

At least one field must be provided for updating.

```json
{
  "quantity": 10
}
```

Optional update fields:

- sku
- name
- quantity
- reorder_level
- role

- **Success Status:** 200 OK
- **Error Status:** 400 Bad Request
- **Not Found Status:** 404 Not Found

## 6. Design Assumptions

1. The supplied CSV contains 24 records.
2. SKU values are repeated in the supplied dataset.
3. SKU will not be treated as a unique record identifier.
4. A unique stockId will be generated for each stock record.
5. stockId is a proposed API design field and is not an original CSV column.
6. The API will use stockId to identify individual records during updates.
7. The role field will accept owner, requester or agent.
8. The API response examples are illustrative and will be verified during implementation and testing.

## 7. Response Examples

### 7.1 GET Response - 200 OK

```json
{
  "success": true,
  "data": [
    {
      "stockId": 1,
      "sku": "SKU-002",
      "name": "Sample C",
      "quantity": 1,
      "reorder_level": 4,
      "role": "owner"
    }
  ]
}
```

### 7.2 POST Response - 201 Created

```json
{
  "success": true,
  "message": "Stock record created successfully",
  "data": {
    "stockId": 25,
    "sku": "SKU-009",
    "name": "Sample New",
    "quantity": 10,
    "reorder_level": 5,
    "role": "owner"
  }
}
```

### 7.3 PATCH Response - 200 OK

```json
{
  "success": true,
  "message": "Stock record updated successfully",
  "data": {
    "stockId": 1,
    "sku": "SKU-002",
    "name": "Sample C",
    "quantity": 10,
    "reorder_level": 4,
    "role": "owner"
  }
}
```

## 8. HTTP Status Codes

| Status Code | Meaning               | Usage                       |
| ----------- | --------------------- | --------------------------- |
| 200         | OK                    | GET and PATCH successful    |
| 201         | Created               | New stock record created    |
| 400         | Bad Request           | Invalid or missing input    |
| 404         | Not Found             | Stock record does not exist |
| 500         | Internal Server Error | Unexpected server error     |

## 9. Error Response Examples

### 9.1 400 Bad Request

```json
{
  "success": false,
  "message": "Invalid input data"
}
```

### 9.2 404 Not Found

```json
{
  "success": false,
  "message": "Stock record not found"
}
```

### 9.3 500 Internal Server Error

```json
{
  "success": false,
  "message": "An unexpected server error occurred"
}
```

## 10. Validation Test Cases

### Test Case 1: Valid Stock Creation

- **Input:** Valid SKU, name, quantity, reorder_level and role.
- **Expected Result:** Stock record should be created successfully.
- **Expected Status Code:** 201 Created.

### Test Case 2: Missing Required Field

- **Input:** Stock creation request without name.
- **Expected Result:** Request should be rejected.
- **Expected Status Code:** 400 Bad Request.

### Test Case 3: Invalid Quantity

- **Input:** Quantity is a negative number (-5).
- **Expected Result:** Request should be rejected.
- **Expected Status Code:** 400 Bad Request.

### Test Case 4: Stock Record Not Found

- **Input:** Update a stock record using a non-existing stockId.
- **Expected Result:** Record should not be updated.
- **Expected Status Code:** 404 Not Found.

## 11. Validation Results

Actual observed results will be recorded after executing the test cases.

| Test Case            | Expected Result | Observed Result | Evidence |
| -------------------- | --------------- | --------------- | -------- |
| Valid stock creation | 201 Created     | Pending testing | Pending  |
| Missing name         | 400 Bad Request | Pending testing | Pending  |
| Negative quantity    | 400 Bad Request | Pending testing | Pending  |
| Non-existing stockId | 404 Not Found   | Pending testing | Pending  |

## 12. Data Validation Rules

1. SKU must not be empty.
2. Name must not be empty.
3. Quantity must be a non-negative integer.
4. Reorder level must be a non-negative integer.
5. Role must be one of: owner, requester or agent.
6. POST requests must contain all required fields.
7. PATCH requests must contain at least one valid field.
8. Invalid field values must be rejected with a 400 Bad Request response.

## 13. Original-to-Output Workflow

1. The original practice-data.csv file is stored in the data/original folder.
2. A separate working copy is stored in the data/working folder.
3. The original dataset is preserved without modification.
4. API specifications are documented in this API contract.
5. Validation tests will be executed against the implemented API.
6. Actual results and supporting evidence will be documented after testing.

## 14. Setup and Reproducibility

- The project uses the supplied practice-data.csv file.
- The original input is preserved separately from the working copy.
- API routes and validation rules are documented in this contract.
- Actual implementation and testing details will be documented after completion.
- Only synthetic or licensed practice data will be used.
- No real accounts, production systems, credentials or personal information will be accessed.

## 15. Limitations

1. This is a simulated inventory practice project.
2. The supplied dataset is not a real client dataset.
3. stockId is a proposed identifier and is not provided in the original CSV.
4. API response examples are illustrative until verified through actual implementation and testing.
