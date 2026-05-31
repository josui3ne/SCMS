const express = require('express');
const session = require('express-session');
const cors = require('cors');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');

const app = express();
const PORT = 5000;

// --- Middleware Configuration ---
app.use(cors({
    origin: 'http://localhost:5173', // Change to your frontend URL if applicable
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Express Session Configuration
app.use(session({
    secret: 'paymaster_secret_key_12345',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true if using HTTPS
        maxAge: 1000 * 60 * 60 * 24 // 1 day expiration
    }
}));

// --- MySQL Database Connection ---
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Replace with your MySQL username
    password: '',      // Replace with your MySQL password
    database: 'EPMS'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('Connected to Database.');
});

// --- Authentication Middleware ---
const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    return res.status(401).json({ message: "Unauthorized. Please log in." });
};


// ==========================================
// 1. AUTHENTICATION ROUTES (Create Account, Login, Logout)
// ==========================================

// Create Account (HR Register)
app.post('/api/auth/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "All fields are required" });

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const query = 'INSERT INTO Users (username, password) VALUES (?, ?)';
        
        db.query(query, [username, hashedPassword], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ message: "Username already exists" });
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({ message: "HR Account created successfully" });
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Login
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "All fields are required" });

    const query = 'SELECT * FROM Users WHERE username = ?';
    db.query(query, [username], async (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(401).json({ message: "Invalid credentials" });

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

        // Establish session
        req.session.user = { id: user.id, username: user.username };
        res.status(200).json({ message: "Login successful", user: req.session.user });
    });
});

// Logout
app.post('/api/auth/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ message: "Logout failed" });
        res.clearCookie('connect.sid');
        res.status(200).json({ message: "Logged out successfully" });
    });
});


// ==========================================
// 2. DEPARTMENT CRUD OPERATIONS
// ==========================================

// CREATE Department
app.post('/api/departments', isAuthenticated, (req, res) => {
    const { departmentCode, departmentName } = req.body;
    const query = 'INSERT INTO Department (departmentCode, departmentName) VALUES (?, ?)';
    db.query(query, [departmentCode, departmentName], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Department added successfully" });
    });
});

// READ All Departments
app.get('/api/departments', isAuthenticated, (req, res) => {
    db.query('SELECT * FROM Department', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
});

// UPDATE Department
app.put('/api/departments/:code', isAuthenticated, (req, res) => {
    const { departmentName } = req.body;
    const query = 'UPDATE Department SET departmentName = ? WHERE departmentCode = ?';
    db.query(query, [departmentName, req.params.code], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Department updated successfully" });
    });
});

// DELETE Department
app.delete('/api/departments/:code', isAuthenticated, (req, res) => {
    const query = 'DELETE FROM Department WHERE departmentCode = ?';
    db.query(query, [req.params.code], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Department deleted successfully" });
    });
});


// ==========================================
// 3. EMPLOYEE CRUD OPERATIONS
// ==========================================

// CREATE Employee
app.post('/api/employees', isAuthenticated, (req, res) => {
    const { employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode } = req.body;
    const query = `INSERT INTO Employee (employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    db.query(query, [employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Employee registered successfully" });
    });
});

// READ All Employees (with Department details mapped)
app.get('/api/employees', isAuthenticated, (req, res) => {
    const query = `SELECT e.*, d.departmentName FROM Employee e 
                   LEFT JOIN Department d ON e.departmentCode = d.departmentCode`;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
});

// UPDATE Employee
app.put('/api/employees/:empNum', isAuthenticated, (req, res) => {
    const { firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode } = req.body;
    const query = `UPDATE Employee SET firstName=?, lastName=?, address=?, position=?, telephone=?, gender=?, hiredDate=?, departmentCode=? 
                   WHERE employeeNumber=?`;
    db.query(query, [firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode, req.params.empNum], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Employee details updated successfully" });
    });
});

// DELETE Employee
app.delete('/api/employees/:empNum', isAuthenticated, (req, res) => {
    const query = 'DELETE FROM Employee WHERE employeeNumber = ?';
    db.query(query, [req.params.empNum], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Employee profile deleted successfully" });
    });
});


// ==========================================
// 4. SALARY / PAYROLL CRUD OPERATIONS (Automated Report Generation)
// ==========================================

// CREATE Salary Record (Net Salary calculation is handled dynamically by MySQL)
app.post('/api/payroll', isAuthenticated, (req, res) => {
    const { employeeNumber, grossSalary, totalDeduction, monthOfPayment } = req.body;
    const query = `INSERT INTO Salary (employeeNumber, grossSalary, totalDeduction, monthOfPayment) 
                   VALUES (?, ?, ?, ?)`;
    db.query(query, [employeeNumber, grossSalary, totalDeduction, monthOfPayment], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Payroll processed successfully for this month" });
    });
});

// READ Payroll Report (Joins Employee, Department, and Salary information)
app.get('/api/payroll/report', isAuthenticated, (req, res) => {
    const query = `
        SELECT 
            s.salaryId, s.monthOfPayment, s.grossSalary, s.totalDeduction, s.netSalary,
            e.employeeNumber, CONCAT(e.firstName, ' ', e.lastName) AS employeeName, e.position,
            d.departmentName
        FROM Salary s
        JOIN Employee e ON s.employeeNumber = e.employeeNumber
        LEFT JOIN Department d ON e.departmentCode = d.departmentCode
        ORDER BY s.monthOfPayment DESC`;
        
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
});

// UPDATE Salary Record
app.put('/api/payroll/:id', isAuthenticated, (req, res) => {
    const { grossSalary, totalDeduction, monthOfPayment } = req.body;
    const query = 'UPDATE Salary SET grossSalary = ?, totalDeduction = ?, monthOfPayment = ? WHERE salaryId = ?';
    db.query(query, [grossSalary, totalDeduction, monthOfPayment, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Payroll record updated successfully" });
    });
});

// DELETE Salary Record
app.delete('/api/payroll/:id', isAuthenticated, (req, res) => {
    const query = 'DELETE FROM Salary WHERE salaryId = ?';
    db.query(query, [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Payroll record deleted" });
    });
});


// Start the Express Server
app.listen(PORT, () => {
    console.log(`PayMaster EPMS Server is running on port ${PORT}`);
});