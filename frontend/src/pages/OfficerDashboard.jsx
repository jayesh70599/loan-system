// src/pages/OfficerDashboard.jsx
import React from 'react';
import ReviewLoans from '../components/ReviewLoans';

export default function OfficerDashboard() {
  return (
    <div className="container">
      <h2>Officer Dashboard</h2>
      <hr style={{ margin: '0 0 1.5rem 0', border: 'none', borderTop: '1px solid #e5e7eb' }} />
      
      {/* --- Review Loans Component --- */}
      <ReviewLoans />
    </div>
  );
}