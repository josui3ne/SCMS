import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Report() {
  const [report, setReport] = useState([]);

  useEffect(() => {
    axios.get('/payroll/report').then(res => setReport(res.data)).catch(err => console.error(err));
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <div className="px-6 py-4 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Master Payroll Sheet</h2>
          <p className="text-xs text-gray-500">Automated structural corporate ledger summary for PayMaster Ltd.</p>
        </div>
        <button onClick={() => window.print()} className="px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-700 transition self-start sm:self-auto">
          Print Ledger Report
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse printable-table">
          <thead>
            <tr className="bg-gray-50 border-b text-xs font-semibold uppercase text-gray-600">
              <th className="px-6 py-3">Employee</th>
              <th className="px-6 py-3">Department</th>
              <th className="px-6 py-3">Period</th>
              <th className="px-6 py-3">Gross</th>
              <th className="px-6 py-3">Deductions</th>
              <th className="px-6 py-3 text-teal-600">Net Pay</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm text-gray-700">
            {report.map(r => (
              <tr key={r.salaryId} className="hover:bg-gray-50">
                <td className="px-6 py-3">
                  <div className="font-semibold text-gray-900">{r.employeeName}</div>
                  <div className="text-xs font-mono text-gray-400">{r.employeeNumber} - {r.position}</div>
                </td>
                <td className="px-6 py-3">{r.departmentName || 'Unassigned'}</td>
                <td className="px-6 py-3 font-medium">{r.monthOfPayment}</td>
                <td className="px-6 py-3 font-mono">{Number(r.grossSalary).toLocaleString()} RWF</td>
                <td className="px-6 py-3 font-mono text-red-600">-{Number(r.totalDeduction).toLocaleString()} RWF</td>
                <td className="px-6 py-3 font-mono font-bold text-teal-600">{Number(r.netSalary).toLocaleString()} RWF</td>
              </tr>
            ))}
            {report.length === 0 && (
              <tr><td colSpan="6" className="text-center p-8 text-gray-400">No payroll metrics generated yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}