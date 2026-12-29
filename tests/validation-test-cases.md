# Inventory API - Validation Test Report

## Test Case 1: Valid Stock Creation

- Input: Valid stock details.
- Expected Status: 201 Created
- Observed Status: 201 Created
- Expected Result: Stock record should be created.
- Observed Result: Stock created successfully.
- Evidence: Thunder Client POST response.

## Test Case 2: Missing Required Field

- Input: Request without name.
- Expected Status: 400 Bad Request
- Observed Status: 400 Bad Request
- Expected Result: Request should be rejected.
- Observed Result: All fields are required.
- Evidence: Thunder Client POST response.

## Test Case 3: Negative Quantity

- Input: quantity = -5
- Expected Status: 400 Bad Request
- Observed Status: 400 Bad Request
- Expected Result: Request should be rejected.
- Observed Result: Quantity and reorder_level must be non-negative integers.
- Evidence: Thunder Client POST response.

## Test Case 4: Non-existing Stock ID

- Input: PATCH /api/stocks/999
- Expected Status: 404 Not Found
- Observed Status: 404 Not Found
- Expected Result: Record should not be updated.
- Observed Result: Stock not found.
- Evidence: Thunder Client PATCH response.

## Additional Test: Invalid Role

- Input: role = admin
- Expected Status: 400 Bad Request
- Observed Status: 400 Bad Request
- Expected Result: Invalid role should be rejected.
- Observed Result: Invalid role.
- Evidence: Thunder Client POST response.

## Conclusion

All five executed validation tests produced the expected results.
