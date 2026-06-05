import React, { useState } from 'react';
import { Search } from 'lucide-react';

export default function FilterBar({ onFilter, onClear }) {
  const [search, setSearch] = useState('');
  const [state, setState] = useState('all');
  const [type, setType] = useState('all');
  const [status, setStatus] = useState('all');
  const [paymentStatus, setPaymentStatus] = useState('all');

  const handleFilterClick = () => {
    onFilter({ search, state, type, status, paymentStatus });
  };

  const handleClearClick = () => {
    setSearch('');
    setState('all');
    setType('all');
    setStatus('all');
    setPaymentStatus('all');
    onClear();
  };

  return (
    <div className="filters-card">
      <div className="search-wrapper">
        <Search className="search-icon" />
        <input
          type="text"
          className="input-search"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleFilterClick()}
        />
      </div>

      <select
        className="filter-select"
        value={state}
        onChange={(e) => setState(e.target.value)}
      >
        <option value="all">Filter By State</option>
        <option value="California">California</option>
        <option value="Texas">Texas</option>
        <option value="Florida">Florida</option>
        <option value="Delaware">Delaware</option>
      </select>

      <select
        className="filter-select"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="all">Filter By Order Type</option>
        <option value="Entity Formation">Entity Formation</option>
        <option value="Family Formation">Family Formation</option>
        <option value="Registered Agent">Registered Agent</option>
        <option value="Corporate Filing">Corporate Filing</option>
      </select>

      <select
        className="filter-select"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="all">Filter By Status</option>
        <option value="Draft">Draft</option>
        <option value="In Progress">In Progress</option>
        <option value="Shipped">Shipped</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        className="filter-select"
        value={paymentStatus}
        onChange={(e) => setPaymentStatus(e.target.value)}
      >
        <option value="all">Filter By Payment Status</option>
        <option value="Paid">Paid</option>
        <option value="Unpaid">Unpaid</option>
        <option value="Pending">Pending</option>
      </select>

      <div className="filters-btn-group">
        <button className="btn btn-primary" onClick={handleFilterClick}>
          Filter
        </button>
        <button className="btn btn-secondary" onClick={handleClearClick}>
          Clear
        </button>
      </div>
    </div>
  );
}
