// src/components/TrackStatus.jsx
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export default function TrackStatus() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyLoans = async () => {
      try {
        setLoading(true);
        const res = await api.get('/loans/my-loans');
        setLoans(res.data);
      } catch (err) {
        toast.error('Failed to fetch loan applications.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchMyLoans();
  }, []);

  if (loading) {
    return <p>Loading applications...</p>;
  }

  return (
    <div>
      <h3>My Loan Applications</h3>
      {loans.length === 0 ? (
        <p>You have not applied for any loans yet.</p>
      ) : (
        // The table styles are now global
        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Tenure</th>
              <th>Score</th>
              <th>Interest Rate</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan._id}>
                <td>${loan.amountRequested.toLocaleString()}</td>
                <td>{loan.tenureMonths} months</td>
                <td>{loan.eligibilityScore || 'N/A'}</td>
                <td>{loan.interestRate ? `${loan.interestRate}%` : 'N/A'}</td>
                <td style={{ fontWeight: 'bold' }}>{loan.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}