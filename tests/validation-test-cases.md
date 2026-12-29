# Inventory API - Validation Test Report

## Test Case 1: Valid Stock Creation

- Input: Valid stock details.
- Expected Status: 201 Created
- Observed Status: 201 Created
- Observed Result: Stock created successfully.
- Status: Passed
- Evidence: `evidence/02-post-create-stock.png`

## Test Case 2: Missing Required Field

- Input: Request without name.
- Expected Status: 400 Bad Request
- Observed Status: 400 Bad Request
- Observed Result: All fields are required.
- Status: Passed
- Evidence: `evidence/05-validation-error.png`

## Test Case 3: Negative Quantity

- Input: quantity = -5
- Expected Status: 400 Bad Request
- Observed Status: 400 Bad Request
- Observed Result: Quantity and reorder_level must be non-negative integers.
- Status: Passed
- Evidence: Thunder Client response verified.

## Test Case 4: Non-existing Stock ID

- Input: Update a non-existing stockId.
- Expected Status: 404 Not Found
- Observed Status: 404 Not Found
- Observed Result: Stock not found.
- Status: Passed
- Evidence: Thunder Client response verified.

## Test Case 5: Invalid Role

- Input: role = invalid
- Expected Status: 400 Bad Request
- Observed Status: 400 Bad Request
- Observed Result: Invalid role.
- Status: Passed
- Evidence: `evidence/06-validation-negative-quantity.png`
