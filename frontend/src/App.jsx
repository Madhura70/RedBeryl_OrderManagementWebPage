import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import OrderList from './components/OrderList';
import OrderDetails from './components/OrderDetails';
import CreateOrderModal from './components/CreateOrderModal';
import { Plus, Download, Trash2, LayoutDashboard, ShoppingBag, Building2, Users } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [sortBy, setSortBy] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    state: 'all',
    type: 'all',
    status: 'all',
    paymentStatus: 'all'
  });
  const [toasts, setToasts] = useState([]);

  // Toast notifier
  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Fetch orders from server
  const fetchOrders = async (currentFilters = filters, currentSort = sortBy) => {
    try {
      let url = `/api/orders?search=${encodeURIComponent(currentFilters.search)}` +
                `&state=${currentFilters.state}` +
                `&type=${currentFilters.type}` +
                `&status=${currentFilters.status}`;
      if (currentSort) {
        url += `&sortBy=${currentSort}`;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch orders');
      const data = await res.json();
      setOrders(data);

      // Auto select the first order if none selected or if selected order is no longer in list
      if (data.length > 0) {
        const stillExists = data.some(o => o.id === selectedOrderId);
        if (!selectedOrderId || !stillExists) {
          setSelectedOrderId(data[0].id);
        }
      } else {
        setSelectedOrderId(null);
        setSelectedOrder(null);
      }
    } catch (err) {
      console.error(err);
      showToast('Error loading orders from backend API.');
    }
  };

  // Fetch selected order details when ID changes
  useEffect(() => {
    if (!selectedOrderId) {
      setSelectedOrder(null);
      return;
    }

    const fetchOrderDetails = async () => {
      try {
        const res = await fetch(`/api/orders/${selectedOrderId}`);
        if (!res.ok) throw new Error('Failed to fetch order details');
        const data = await res.json();
        setSelectedOrder(data);
      } catch (err) {
        console.error(err);
        showToast('Error loading order details.');
      }
    };

    fetchOrderDetails();
  }, [selectedOrderId]);

  // Load orders on load and when filters/sorting changes
  useEffect(() => {
    fetchOrders();
  }, [filters, sortBy]);

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      state: 'all',
      type: 'all',
      status: 'all',
      paymentStatus: 'all'
    });
    setSortBy('');
  };

  const handleCreateOrder = async (orderData) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (!res.ok) throw new Error('Failed to create order');
      const newOrder = await res.json();
      
      showToast(`Draft Order for ${newOrder.company} created successfully!`);
      
      // Refresh list and select the new order
      setSelectedOrderId(newOrder.id);
      fetchOrders();
    } catch (err) {
      console.error(err);
      showToast('Error saving new draft order.');
    }
  };

  const handleDeleteDrafts = async () => {
    if (!window.confirm('Are you sure you want to delete all draft orders? This action cannot be undone.')) {
      return;
    }

    try {
      const res = await fetch('/api/orders/drafts', { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete drafts');
      const result = await res.json();
      
      showToast(result.message || 'Draft orders deleted.');
      fetchOrders();
    } catch (err) {
      console.error(err);
      showToast('Error deleting drafts.');
    }
  };

  const handleExportCSV = () => {
    if (orders.length === 0) {
      showToast('No orders available to export.');
      return;
    }

    const headers = ['Order ID', 'Company', 'Type', 'State', 'Date', 'Status', 'Placed By', 'Email'];
    const rows = orders.map((o) => [
      o.id,
      o.company,
      o.type,
      o.state,
      o.date,
      o.status,
      o.placedBy,
      o.contact.email
    ]);

    // Standard CSV compilation
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += [headers.join(','), ...rows.map((row) => row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `vState_Orders_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Orders list exported to CSV successfully!');
  };

  // Stats calculation for Dashboard
  const totalOrders = orders.length;
  const draftOrdersCount = orders.filter(o => o.status.toLowerCase() === 'draft').length;
  const inProgressOrdersCount = orders.filter(o => o.status.toLowerCase() === 'in progress').length;
  const completedOrdersCount = orders.filter(o => o.status.toLowerCase() === 'completed').length;
  const shippedOrdersCount = orders.filter(o => o.status.toLowerCase() === 'shipped').length;

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Panel wrapper */}
      <div className="main-wrapper">
        <Navbar />

        {/* Tab-driven layouts */}
        {activeTab === 'orders' ? (
          <main className="page-container">
            {/* Orders Header Row */}
            <div className="page-header-row">
              <div className="page-title-group">
                <h1>Orders</h1>
                <p>Manage all your orders here</p>
              </div>

              <div className="header-action-group">
                <button className="btn btn-secondary" onClick={() => setIsModalOpen(true)}>
                  <Plus size={16} />
                  Create Order
                </button>
                <button className="btn btn-primary" onClick={handleExportCSV}>
                  <Download size={16} />
                  Export CSV
                </button>
                <button className="btn btn-secondary" onClick={handleDeleteDrafts} style={{ color: '#ef4444', borderColor: '#fee2e2' }}>
                  <Trash2 size={16} />
                  Delete All Drafts
                </button>
              </div>
            </div>

            {/* Filters */}
            <FilterBar onFilter={handleFilter} onClear={handleClearFilters} />

            {/* Split Panel */}
            <div className="workspace-layout">
              <OrderList
                orders={orders}
                selectedOrderId={selectedOrderId}
                onSelectOrder={setSelectedOrderId}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
              <OrderDetails order={selectedOrder} />
            </div>
          </main>
        ) : (
          <main className="page-container" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div className="page-header-row">
              <div className="page-title-group">
                <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
                <p>System Overview & Analytics</p>
              </div>
            </div>

            {/* Dashboard Mock Panel */}
            {activeTab === 'dashboard' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                  <div style={{ padding: '24px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)' }}>
                    <div style={{ color: '#4b5563', fontSize: '14px', fontWeight: '500' }}>Total Orders</div>
                    <div style={{ fontSize: '28px', fontWeight: '700', color: '#1e62d0', marginTop: '8px' }}>{totalOrders}</div>
                  </div>
                  <div style={{ padding: '24px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)' }}>
                    <div style={{ color: '#4b5563', fontSize: '14px', fontWeight: '500' }}>Active Drafts</div>
                    <div style={{ fontSize: '28px', fontWeight: '700', color: '#6b7280', marginTop: '8px' }}>{draftOrdersCount}</div>
                  </div>
                  <div style={{ padding: '24px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)' }}>
                    <div style={{ color: '#4b5563', fontSize: '14px', fontWeight: '500' }}>In Progress / Shipped</div>
                    <div style={{ fontSize: '28px', fontWeight: '700', color: '#f59e0b', marginTop: '8px' }}>{inProgressOrdersCount + shippedOrdersCount}</div>
                  </div>
                  <div style={{ padding: '24px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)' }}>
                    <div style={{ color: '#4b5563', fontSize: '14px', fontWeight: '500' }}>Completed Orders</div>
                    <div style={{ fontSize: '28px', fontWeight: '700', color: '#10b981', marginTop: '8px' }}>{completedOrdersCount}</div>
                  </div>
                </div>

                <div style={{ padding: '40px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', textAlign: 'center' }}>
                  <LayoutDashboard size={48} style={{ color: '#9ca3af', marginBottom: '16px' }} />
                  <h3>Welcome to the vState Dashboard</h3>
                  <p style={{ color: '#6b7280', marginTop: '8px' }}>Use the left sidebar navigation to switch panels or manage orders.</p>
                </div>
              </div>
            ) : activeTab === 'companies' ? (
              <div style={{ padding: '40px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', textAlign: 'center' }}>
                <Building2 size={48} style={{ color: '#9ca3af', marginBottom: '16px' }} />
                <h3>Companies Register</h3>
                <p style={{ color: '#6b7280', marginTop: '8px' }}>Currently tracking registered companies and active client entities.</p>
              </div>
            ) : activeTab === 'users' ? (
              <div style={{ padding: '40px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', textAlign: 'center' }}>
                <Users size={48} style={{ color: '#9ca3af', marginBottom: '16px' }} />
                <h3>Authorized Users</h3>
                <p style={{ color: '#6b7280', marginTop: '8px' }}>Manage administrators, account managers, and customer profiles.</p>
              </div>
            ) : (
              <div style={{ padding: '40px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', textAlign: 'center' }}>
                <HelpCircle size={48} style={{ color: '#9ca3af', marginBottom: '16px' }} />
                <h3>Support & Settings Helpdesk</h3>
                <p style={{ color: '#6b7280', marginTop: '8px' }}>Search FAQs, view system tutorials, or contact vState administrators.</p>
              </div>
            )}
          </main>
        )}
      </div>

      {/* Create Order Dialog Form Modal */}
      <CreateOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateOrder}
      />

      {/* Floating Toast Alerts */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
