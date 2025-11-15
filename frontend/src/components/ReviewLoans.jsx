// src/components/ReviewLoans.jsx
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export default function ReviewLoans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  // ... (fetchPendingLoans and useEffect are the same) ...
  const fetchPendingLoans = async () => {
    try {
      setLoading(true);
      const res = await api.get('/officer/loans/pending');
      setLoans(res.data);
    } catch (err)
 {
      toast.error('Failed to fetch pending loans.');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchPendingLoans();
  }, []);

  const handleReview = async (loanId, newStatus) => {
    try {
      const res = await api.post(`/officer/loans/${loanId}/review`, {
        status: newStatus,
      });
      toast.success(res.data.message || `Loan ${newStatus.toLowerCase()}`);
      setLoans((prevLoans) => prevLoans.filter((loan) => loan._id !== loanId));
    } catch (err) {
      toast.error('Failed to review loan.');
    }
  };

  if (loading) {
    return <p>Loading pending applications...</p>;
  }

  return (
    <div>
      <h3>Pending Loan Applications</h3>
      {loans.length === 0 ? (
        <p>No pending applications to review.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Tenure</th>
              <th>Score</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan._id}>
                <td>${loan.amountRequested.toLocaleString()}</td>
                <td>{loan.tenureMonths} months</td>
                <td style={{ fontWeight: 'bold' }}>
                  {loan.eligibilityScore || 'N/A'}
                </td>
                <td style={{ display: 'flex', gap: '0.5rem' }}>
                  {/* --- Use new button classes --- */}
                  <button
                    onClick={() => handleReview(loan._id, 'APPROVED')}
                    className="btn-success"
                    style={{ width: 'auto' }} /* Override full-width */
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReview(loan._id, 'REJECTED')}
                    className="btn-danger"
                    style={{ width: 'auto' }} /* Override full-width */
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}