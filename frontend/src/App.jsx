import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import AppLayout from './component/AppLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import CreateAccount from './pages/CreateAccount';
import AddDepartment from './pages/AddDepartment';
import AddEmployee from './pages/AddEmployee';
import AddSalary from './pages/AddSalary';
import Report from './pages/Report';
import Logout from './pages/Logout';

// Configure Axios defaults to automatically send session cookies to the Express backend
axios.defaults.baseURL = 'http://localhost:5000/api';
axios.defaults.withCredentials = true;

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<CreateAccount />} />

        {/* Protected Dashboard/HR System Routes */}
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-department" element={<AddDepartment />} />
          <Route path="add-employee" element={<AddEmployee />} />
          <Route path="add-salary" element={<AddSalary />} />
          <Route path="report" element={<Report />} />
          <Route path="logout" element={<Logout />} />
        </Route>

        {/* Fallback Catch-all Route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;