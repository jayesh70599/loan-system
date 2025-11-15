// src/pages/CustomerDashboard.jsx
import React from 'react';
import ApplyLoan from '../components/ApplyLoan';
import TrackStatus from '../components/TrackStatus';

export default function CustomerDashboard() {
  return (
    <div className="container">
      <h2>My Dashboard</h2>
      
      {/* --- Apply Loan Form --- */}
      <ApplyLoan />
      
      <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #e5e7eb' }} />

      {/* --- Track Status Section --- */}
      <TrackStatus />
    </div>
  );
}