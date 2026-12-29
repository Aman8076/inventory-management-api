
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const csvPath = path.join(
    __dirname,
    "data",
    "working",
    "practice-data.csv"
);

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Inventory API is running");
});

// GET: Retrieve all stocks or filter by SKU
app.get("/api/stocks", (req, res) => {
    try {
        const csvData = fs.readFileSync(csvPath, "utf8").trim();
      const lines = csvData.split(/\r?\n/).filter(line => line.trim() !== "");

        let stocks = lines.slice(1).map((line, index) => {
            const values = line.split(",");

            return {
                stockId: index + 1,
                sku: values[0],
                name: values[1],
                quantity: Number(values[2]),
                reorder_level: Number(values[3]),
                role: values[4]
            };
        });

        const { sku } = req.query;

        if (sku) {
            stocks = stocks.filter(stock => stock.sku === sku);
        }

        res.status(200).json({
            success: true,
            message: "Stock records retrieved successfully",
            data: stocks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve stock records"
        });
    }
});

// POST: Create a new stock
app.post("/api/stocks", (req, res) => {
    const { sku, name, quantity, reorder_level, role } = req.body;

    if (
        !sku ||
        !name ||
        quantity === undefined ||
        reorder_level === undefined ||
        !role
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(reorder_level) ||
        quantity < 0 ||
        reorder_level < 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Quantity and reorder_level must be non-negative integers"
        });
    }

    if (!["owner", "requester", "agent"].includes(role)) {
        return res.status(400).json({
            success: false,
            message: "Invalid role"
        });
    }

    try {
        const csvData = fs.readFileSync(csvPath, "utf8").trim();
        const lines = csvData.split(/\r?\n/).filter(line => line.trim() !== "");

        const newStock = {
            stockId: lines.length,
            sku,
            name,
            quantity,
            reorder_level,
            role
        };

        const newRow = [
            sku,
            name,
            quantity,
            reorder_level,
            role
        ].join(",");

        fs.appendFileSync(csvPath, "\n" + newRow);

        res.status(201).json({
            success: true,
            message: "Stock created successfully",
            data: newStock
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to create stock"
        });
    }
});


app.patch("/api/stocks/:stockId", (req, res) => {
    const stockId = Number(req.params.stockId);

    const allowedFields = [
        "sku",
        "name",
        "quantity",
        "reorder_level",
        "role"
    ];

    const updates = req.body;

    if (!Number.isInteger(stockId) || stockId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid stock ID"
        });
    }

    if (
        !updates ||
        Object.keys(updates).length === 0 ||
        Object.keys(updates).some(key => !allowedFields.includes(key))
    ) {
        return res.status(400).json({
            success: false,
            message: "Provide valid fields to update"
        });
    }

    if (
        ("sku" in updates && !updates.sku) ||
        ("name" in updates && !updates.name)
    ) {
        return res.status(400).json({
            success: false,
            message: "SKU and name cannot be empty"
        });
    }

    if (
        ("quantity" in updates &&
            (!Number.isInteger(updates.quantity) || updates.quantity < 0)) ||
        ("reorder_level" in updates &&
            (!Number.isInteger(updates.reorder_level) || updates.reorder_level < 0))
    ) {
        return res.status(400).json({
            success: false,
            message: "Quantity and reorder_level must be non-negative integers"
        });
    }

    if (
        "role" in updates &&
        !["owner", "requester", "agent"].includes(updates.role)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid role"
        });
    }

    try {
        const csvData = fs.readFileSync(csvPath, "utf8").trim();
        const lines = csvData.split(/\r?\n/).filter(line => line.trim() !== "");

        const stocks = lines.slice(1).map((line, index) => {
            const values = line.split(",");

            return {
                stockId: index + 1,
                sku: values[0],
                name: values[1],
                quantity: Number(values[2]),
                reorder_level: Number(values[3]),
                role: values[4]
            };
        });

        const stockIndex = stocks.findIndex(stock => stock.stockId === stockId);

        if (stockIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "Stock not found"
            });
        }

        const updatedStock = {
            ...stocks[stockIndex],
            ...updates
        };

        stocks[stockIndex] = updatedStock;

        const updatedCsv = [
            lines[0],
            ...stocks.map(stock => [
                stock.sku,
                stock.name,
                stock.quantity,
                stock.reorder_level,
                stock.role
            ].join(","))
        ].join("\n");

        fs.writeFileSync(csvPath, updatedCsv);

        res.status(200).json({
            success: true,
            message: "Stock updated successfully",
            data: updatedStock
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to update stock"
        });
    }
});


app.delete("/api/stocks/:stockId", (req, res) => {
    const stockId = Number(req.params.stockId);

    if (!Number.isInteger(stockId) || stockId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid stock ID"
        });
    }

    try {
        const csvData = fs.readFileSync(csvPath, "utf8").trim();
        const lines = csvData.split(/\r?\n/).filter(line => line.trim() !== "");

        const stocks = lines.slice(1).map((line, index) => {
            const values = line.split(",");

            return {
                stockId: index + 1,
                sku: values[0],
                name: values[1],
                quantity: Number(values[2]),
                reorder_level: Number(values[3]),
                role: values[4]
            };
        });

        const stock = stocks.find(item => item.stockId === stockId);

        if (!stock) {
            return res.status(404).json({
                success: false,
                message: "Stock not found"
            });
        }

        const remainingStocks = stocks.filter(
            item => item.stockId !== stockId
        );

        const updatedCsv = [
            lines[0],
            ...remainingStocks.map(item => [
                item.sku,
                item.name,
                item.quantity,
                item.reorder_level,
                item.role
            ].join(","))
        ].join("\n");

        fs.writeFileSync(csvPath, updatedCsv);

        res.status(200).json({
            success: true,
            message: "Stock deleted successfully",
            data: stock
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to delete stock"
        });
    }
});


// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
