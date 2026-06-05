import React from 'react';

export default function OrderList({ orders, selectedOrderId, onSelectOrder, sortBy, onSortChange }) {
  // Format state helper
  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'draft': return 'draft';
      case 'completed': return 'completed';
      case 'in progress': return 'in_progress';
      case 'shipped': return 'shipped';
      default: return '';
    }
  };

  return (
    <div className="left-panel">
      <div className="panel-header">
        <div className="panel-title-group">
          <span className="panel-title">Orders</span>
          <span className="badge-count">{orders.length}</span>
        </div>

        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="">Select a Field to Sort</option>
          <option value="date_desc">Date: Newest First</option>
          <option value="date_asc">Date: Oldest First</option>
          <option value="id_asc">Order ID: Ascending</option>
          <option value="id_desc">Order ID: Descending</option>
          <option value="company_asc">Company Name: A-Z</option>
          <option value="company_desc">Company Name: Z-A</option>
        </select>
      </div>

      <div className="orders-list">
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '24px', color: '#9ca3af', fontSize: '13px' }}>
            No orders found matching filters.
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className={`order-item-card ${selectedOrderId === order.id ? 'active' : ''}`}
              onClick={() => onSelectOrder(order.id)}
            >
              <div className="order-item-info">
                <span className="order-item-id">ORDER-ID {order.id}</span>
                <span className="order-item-company">{order.company}</span>
                <span className="order-item-meta">
                  Order Type: <span>{order.type}</span>
                </span>
                <span className="order-item-meta">
                  State: <span>{order.state}</span>
                </span>
                <span className="order-item-date">{order.date}</span>
              </div>
              <span className={`status-badge ${getStatusClass(order.status)}`}>
                {order.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
