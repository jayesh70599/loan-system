// src/components/ApplyLoan.jsx
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export default function ApplyLoan() {
  const [formData, setFormData] = useState({
    amountRequested: '',
    tenureMonths: '',
    income: '',
    creditScore: '',
  });
  const [loading, setLoading] = useState(false);

  const { amountRequested, tenureMonths, income, creditScore } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!amountRequested || !tenureMonths || !income || !creditScore) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/loans/apply', {
        amountRequested: Number(amountRequested),
        tenureMonths: Number(tenureMonths),
        income: Number(income),
        creditScore: Number(creditScore),
      });

      toast.success(res.data.message || 'Application submitted!');
      
      setFormData({
        amountRequested: '',
        tenureMonths: '',
        income: '',
        creditScore: '',
      });

    } catch (err) {
      const message = err.response?.data?.message || 'Application failed.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    // We removed the styled outer div.
    <>
      <h3>Apply for a New Loan</h3>
      <form onSubmit={onSubmit}>
        <div>
          <label>Amount Requested ($):</label>
          <input
            type="number"
            name="amountRequested"
            value={amountRequested}
            onChange={onChange}
            min="1000"
            required
          />
        </div>
        <div>
          <label>Loan Tenure (in Months):</label>
          <input
            type="number"
            name="tenureMonths"
            value={tenureMonths}
            onChange={onChange}
            min="6"
            max="120"
            required
          />
        </div>
        <div>
          <label>Your Annual Income ($):</label>
          <input
            type="number"
            name="income"
            value={income}
            onChange={onChange}
            min="0"
            required
          />
        </div>
        <div>
          <label>Your Credit Score (300-850):</label>
          <input
            type="number"
            name="creditScore"
            value={creditScore}
            onChange={onChange}
            min="300"
            max="850"
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </>
  );
}