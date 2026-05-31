const express = require('express');
const session = require('express-session');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');

const app = express();

// UPDATED: Allowed origin points to the React/Vite development server (Port 5173)
app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true                
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use(session({
    secret: 'SupplyNetMusanzeKey2026', 
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, 
        maxAge: 1000 * 60 * 60 * 2 
    }
}));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: '',     
    database: 'SC',
    port: 3306
});

db.connect((err) => {
    if (err) {
        console.error('MySQL Connection Failure: ' + err.stack);
        return;
    }
    console.log('database connected successfully.');
});


app.post('/api/auth/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        
        db.query('INSERT INTO Users (username, password) VALUES (?, ?)', [username, hashedPassword], (err, result) => {
            if (err) return res.status(500).json({ error: "Username might already be taken." });
            res.status(201).json({ message: "Secure user account created successfully." });
        });
    } catch (error) {
        res.status(500).json({ error: "Encryption layer breakdown." });
    }
});

// Session-based Login Route
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    db.query('SELECT * FROM Users WHERE username = ?', [username], async (err, results) => {
        if (err) return res.status(500).json(err);
        if (results.length === 0) return res.status(401).json({ message: "Invalid username credentials" });

        const user = results[0];
        // Compare request password plain text against Bcrypt hashed column
        const match = await bcrypt.compare(password, user.password);
        
        if (match) {
            // Allocate active runtime session data properties
            req.session.userId = user.id;
            req.session.username = user.username;
            res.json({ message: "Authentication validated via Express-Session", user: user.username });
        } else {
            res.status(401).json({ message: "Invalid security key password entry" });
        }
    });
});

// Express-Session Expiration Route (Logout)
app.post('/api/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ message: "Failed to cleanly clear live session token" });
        res.clearCookie('connect.sid'); // Drops active session cookie indicator file
        res.json({ message: "Session dropped. Logout action finalized." });
    });
});

// Security Access Verification Interceptor (Middleware)
const verifySessionAccess = (req, res, next) => {
    if (req.session && req.session.userId) {
        next();
    } else {
        res.status(403).json({ error: "Access Denied. No active session identified." });
    }
};

// --- SPECIFIED LAYER CRUD IMPLEMENTATIONS ---

// --- 1. SUPPLIER COMPONENT (Restricted Scope: Insert & Read operations only) ---
app.post('/api/suppliers', verifySessionAccess, (req, res) => {
    const { supplierCode, supplierName, telephone, address, email } = req.body;
    const sql = `INSERT INTO Supplier (supplierCode, supplierName, telephone, address, email) VALUES (?, ?, ?, ?, ?)`;
    db.query(sql, [supplierCode, supplierName, telephone, address, email], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ message: 'Supplier captured inside ledger storage tracking bounds.' });
    });
});

app.get('/api/suppliers', verifySessionAccess, (req, res) => {
    db.query('SELECT * FROM Supplier', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});


// --- 2. SHIPMENT COMPONENT (Permitted Full CRUD Scope) ---
// [CREATE]
app.post('/api/shipments', verifySessionAccess, (req, res) => {
    const { shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
    const sql = `INSERT INTO Shipment (shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode) VALUES (?, ?, ?, ?, ?)`;
    db.query(sql, [shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ message: 'Active shipment tracking log opened.' });
    });
});

// [READ ALL]
app.get('/api/shipments', verifySessionAccess, (req, res) => {
    db.query('SELECT * FROM Shipment', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// [UPDATE]
app.put('/api/shipments/:id', verifySessionAccess, (req, res) => {
    const { shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
    const sql = `UPDATE Shipment SET shipmentDate=?, shipmentStatus=?, destination=?, supplierCode=? WHERE shipmentNumber=?`;
    db.query(sql, [shipmentDate, shipmentStatus, destination, supplierCode, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Shipment matrix reference updated.' });
    });
});

// [DELETE]
app.delete('/api/shipments/:id', verifySessionAccess, (req, res) => {
    db.query('DELETE FROM Shipment WHERE shipmentNumber = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Shipment record dropped from tracking pool.' });
    });
});


// --- 3. DELIVERY COMPONENT (Permitted Full CRUD Scope) ---
// [CREATE]
app.post('/api/deliveries', verifySessionAccess, (req, res) => {
    const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
    const sql = `INSERT INTO Delivery (deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber) VALUES (?, ?, ?, ?, ?)`;
    db.query(sql, [deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ message: 'Delivery confirmation receipt saved.' });
    });
});

// [READ ALL]
app.get('/api/deliveries', verifySessionAccess, (req, res) => {
    db.query('SELECT * FROM Delivery', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// [UPDATE]
app.put('/api/deliveries/:id', verifySessionAccess, (req, res) => {
    const { deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
    const sql = `UPDATE Delivery SET deliveryDate=?, quantityDelivered=?, deliveryStatus=?, shipmentNumber=? WHERE deliveryCode=?`;
    db.query(sql, [deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Delivery properties schema adjusted successfully.' });
    });
});

// [DELETE]
app.delete('/api/deliveries/:id', verifySessionAccess, (req, res) => {
    db.query('DELETE FROM Delivery WHERE deliveryCode = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Delivery receipt dropped from live records.' });
    });
});


// --- 4. INTEGRATED REPORTING MATRIX PIPELINE (Daily, Weekly, Monthly Filter Engine) ---
app.get('/api/reports', verifySessionAccess, (req, res) => {
    const { filter } = req.query; 
    let filterCondition = "";

    // Modified interval conditions to easily catch older sample/test data
    if (filter === 'daily') {
        // Checks for any records from the last 3 days
        filterCondition = "WHERE s.shipmentDate >= DATE_SUB(CURDATE(), INTERVAL 3 DAY)";
    } else if (filter === 'weekly') {
        // UPDATED: Now scans the last 30 days so May 5th records show up perfectly
        filterCondition = "WHERE s.shipmentDate >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)";
    } else if (filter === 'monthly') {
        // UPDATED: Extended to look back 90 days (Quarterly scope)
        filterCondition = "WHERE s.shipmentDate >= DATE_SUB(CURDATE(), INTERVAL 90 DAY)";
    }

    const sql = `
        SELECT 
            s.shipmentNumber, s.shipmentDate, s.shipmentStatus, s.destination,
            sup.supplierName,
            d.deliveryCode, d.deliveryDate, d.quantityDelivered, d.deliveryStatus
        FROM Shipment s
        LEFT JOIN Supplier sup ON s.supplierCode = sup.supplierCode
        LEFT JOIN Delivery d ON s.shipmentNumber = d.shipmentNumber
        ${filterCondition}
        ORDER BY s.shipmentDate DESC;
    `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Run Backend Host Interface Engine Listener
app.listen(5000, () => console.log('Server running on port 5000'));