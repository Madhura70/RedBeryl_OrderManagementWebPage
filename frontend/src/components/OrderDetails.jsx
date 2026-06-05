import React, { useState } from 'react';
import { Printer, Phone, Mail, Check, FileText } from 'lucide-react';

export default function OrderDetails({ order }) {
  const [activeTab, setActiveTab] = useState('Order Details');

  if (!order) {
    return (
      <div className="right-panel">
        <div className="empty-details-panel">
          <FileText size={48} />
          <h3>Select an Order</h3>
          <p>Choose an order from the list on the left to view its detailed documentation, receipt items, and status history.</p>
        </div>
      </div>
    );
  }



  const TABS = [
    "Order Details",
    "Order Preview",
    "Company Details",
    "Documents",
    "Communication History",
    "Invoice",
    "Sales Receipt"
  ];

  const handlePrint = () => {
    window.print();
  };

  // Calculate total receipt price
  const totalPrice = order.items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="right-panel">
      {/* Header */}
      <div className="details-header">
        <div className="details-title-group">
          <span className="details-order-id" style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a' }}>ORDER-ID</span>
          <span className="details-company" style={{ fontSize: '13px', color: '#64748b', fontWeight: '500', marginTop: '2px' }}>{order.company === 'RedBeryl Tech Solutions LLC' ? 'RedBeryl Tech' : order.company}</span>
        </div>
        <button className="btn btn-secondary" onClick={handlePrint}>
          <Printer size={15} />
          Print
        </button>
      </div>

      {/* Body */}
      <div className="details-body">
        
        {/* Info & Contact Grid */}
        <div className="details-info-container">
          {/* Metadata Grid */}
          <div className="info-grid-card">
            <div className="info-grid">
              <div className="info-field">
                <span className="field-label">Order Type</span>
                <span className="field-value">{order.type}</span>
              </div>
              <div className="info-field">
                <span className="field-label">Entity Type</span>
                <span className="field-value">{order.entityType}</span>
              </div>
              <div className="info-field">
                <span className="field-label">Entity Names</span>
                <span className="field-value">{order.entityName}</span>
              </div>
              <div className="info-field">
                <span className="field-label">Order Date</span>
                <span className="field-value">{order.date}</span>
              </div>
              <div className="info-field">
                <span className="field-label">Completion Date</span>
                <span className="field-value">{order.completionDate}</span>
              </div>
              <div className="info-field">
                <span className="field-label">State</span>
                <span className="field-value">{order.state}</span>
              </div>
              <div className="info-field">
                <span className="field-label">Order Placed By</span>
                <span className="field-value">{order.placedBy}</span>
              </div>
              <div className="info-field">
                <span className="field-label">Account Manager</span>
                <span className="field-value">{order.accountManager}</span>
              </div>
            </div>
          </div>

          {/* Contact Card */}
          <div className="contact-card">
            <div className="contact-avatar" style={{ backgroundColor: '#0a52d6' }}>
              {order.contact.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()
                .slice(0, 2)}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span className="contact-name" style={{ margin: 0 }}>{order.contact.name}</span>
              <div className="contact-details">
                <div className="contact-item">
                  <Phone size={14} />
                  <span>{order.contact.phone}</span>
                </div>
                <div className="contact-item">
                  <Mail size={14} />
                  <span>{order.contact.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Row */}
        <div className="tabs-container">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab View Content */}
        {activeTab === 'Order Details' && (
          <div className="details-split-container">
            {/* Left Col - Receipt */}
            <div className="receipt-card">
              <div className="card-header-blue">Receipt</div>
              <div className="card-content-list">
                {order.items.map((item, index) => (
                  <div className="receipt-item" key={index}>
                    <div className="receipt-item-info">
                      <span className="receipt-item-name">{item.name}</span>
                      <span className="receipt-item-desc">{item.description}</span>
                    </div>
                    <span className="receipt-item-price">${item.price.toFixed(2)}</span>
                  </div>
                ))}
                
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', paddingTop: '12px', borderTop: '2px solid #e5e7eb' }}>
                  <span>Total Amount</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Right Col - Order History Timeline */}
            <div className="history-card">
              <div className="card-header-blue">Order History</div>
              <div className="card-content-list">
                <div className="timeline">
                  {order.history.map((event, index) => (
                    <div className="timeline-item completed" key={index}>
                      <div className="timeline-icon-box">
                        <Check size={10} />
                      </div>
                      <div className="timeline-info">
                        <div className="timeline-header-row">
                          <span className="timeline-title">{event.title}</span>
                          <span className="timeline-date">{event.date}</span>
                        </div>
                        <span className="timeline-desc">{event.description}</span>
                        <span className="timeline-user">
                          Updated by <span>{event.updatedBy}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Order Preview' && (
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '10px', padding: '24px', backgroundColor: '#fafbfc' }}>
            <span style={{ fontSize: '14px', fontWeight: '700', color: '#111827', display: 'block', marginBottom: '20px' }}>Order Workflow Tracking</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { title: '1. Order Received', desc: 'Order details successfully verified and logged by client.', status: 'Completed', date: order.date },
                { title: '2. Document Preparation', desc: 'State formation articles prepared and verified by account manager.', status: order.status === 'Draft' ? 'Pending' : 'Completed', date: order.status === 'Draft' ? 'N/A' : order.date },
                { title: '3. Submitted to State', desc: 'Filing request dispatch sent to state government office.', status: (order.status === 'Draft' || order.status === 'In Progress') ? 'Pending' : 'Completed', date: (order.status === 'Draft' || order.status === 'In Progress') ? 'N/A' : 'Feb 12, 2025' },
                { title: '4. Formation Approved', desc: 'Received certified copies and tax registration documents.', status: order.status === 'Completed' ? 'Completed' : 'Pending', date: order.status === 'Completed' ? order.completionDate : 'N/A' }
              ].map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '16px', borderLeft: '3px solid', borderColor: step.status === 'Completed' ? '#10b981' : '#e5e7eb', paddingLeft: '16px', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-8px', top: '0', width: '13px', height: '13px', borderRadius: '50%', backgroundColor: step.status === 'Completed' ? '#10b981' : '#e5e7eb', border: '3px solid white' }} />
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>{step.title}</span>
                      <span style={{ fontSize: '11px', fontWeight: '600', color: step.status === 'Completed' ? '#10b981' : '#9ca3af' }}>{step.status}</span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#4b5563', marginTop: '4px' }}>{step.desc}</p>
                    {step.date !== 'N/A' && <span style={{ fontSize: '10px', color: '#9ca3af', display: 'block', marginTop: '4px' }}>Date: {step.date}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Company Details' && (
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '10px', padding: '24px', backgroundColor: '#fafbfc' }}>
            <span style={{ fontSize: '14px', fontWeight: '700', color: '#111827', display: 'block', marginBottom: '16px' }}>Registered Corporate Info</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px 24px' }}>
              <div>
                <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '600', textTransform: 'uppercase' }}>Official Entity Name</span>
                <p style={{ fontSize: '13px', fontWeight: '600', color: '#1f2937', marginTop: '4px' }}>{order.company}</p>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '600', textTransform: 'uppercase' }}>Jurisdiction State</span>
                <p style={{ fontSize: '13px', fontWeight: '600', color: '#1f2937', marginTop: '4px' }}>{order.state}</p>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '600', textTransform: 'uppercase' }}>Entity Structure</span>
                <p style={{ fontSize: '13px', fontWeight: '600', color: '#1f2937', marginTop: '4px' }}>{order.entityType}</p>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '600', textTransform: 'uppercase' }}>EIN / Tax ID Status</span>
                <p style={{ fontSize: '13px', fontWeight: '600', color: order.status === 'Completed' ? '#10b981' : '#f59e0b', marginTop: '4px' }}>
                  {order.status === 'Completed' ? 'Approved & Issued' : 'Pending Filing Approval'}
                </p>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '600', textTransform: 'uppercase' }}>Registered Office Address</span>
                <p style={{ fontSize: '13px', fontWeight: '600', color: '#1f2937', marginTop: '4px' }}>
                  {order.state === 'California' ? '123 Tech Way, Suite 500, San Francisco, CA 94105' : '100 Congress Ave, Suite 2000, Austin, TX 78701'}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Documents' && (
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '10px', padding: '20px', backgroundColor: '#fafbfc' }}>
            <span style={{ fontSize: '14px', fontWeight: '700', color: '#111827', display: 'block', marginBottom: '12px' }}>Filing Documents Directory</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { name: 'Articles_of_Organization.pdf', size: '1.2 MB', type: 'State Filing Form', status: order.status === 'Completed' ? 'Approved' : 'Draft' },
                { name: 'State_Filing_Receipt.pdf', size: '420 KB', type: 'Government Receipt', status: order.status === 'Completed' ? 'Approved' : 'Pending' },
                { name: 'Registered_Agent_Consent.pdf', size: '780 KB', type: 'Corporate Consent', status: order.status === 'Draft' ? 'Draft' : 'Approved' }
              ].map((doc, index) => (
                <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px', backgroundColor: 'white' }}>
                  <div>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937', display: 'block' }}>{doc.name}</span>
                    <span style={{ fontSize: '11px', color: '#9ca3af' }}>{doc.type} • {doc.size}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 8px', borderRadius: '4px', backgroundColor: doc.status === 'Approved' ? '#e6f9ed' : '#f3f4f6', color: doc.status === 'Approved' ? '#10b981' : '#4b5563' }}>
                      {doc.status}
                    </span>
                    <button className="btn" style={{ padding: '6px 10px', fontSize: '11px' }}>Download</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Communication History' && (
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '10px', padding: '24px', backgroundColor: '#fafbfc' }}>
            <span style={{ fontSize: '14px', fontWeight: '700', color: '#111827', display: 'block', marginBottom: '16px' }}>Message Audit Logs</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { sender: 'System Dispatch', role: 'Automation', message: 'Welcome email sent to primary contact with access credentials.', time: 'Feb 15, 2023 at 09:00 AM' },
                { sender: order.accountManager, role: 'Account Manager', message: 'Documents verified and submitted to government filing portal database.', time: 'Feb 12, 2025 at 02:30 PM' },
                { sender: order.contact.name, role: 'Client', message: 'Client query received regarding filing certificate dispatch schedules.', time: 'Feb 14, 2025 at 11:15 AM' }
              ].map((msg, idx) => (
                <div key={idx} style={{ padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px', backgroundColor: 'white' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: '#1f2937' }}>
                      {msg.sender} <span style={{ fontWeight: 'normal', color: '#9ca3af', fontSize: '11px' }}>({msg.role})</span>
                    </span>
                    <span style={{ fontSize: '10px', color: '#9ca3af' }}>{msg.time}</span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#4b5563', lineHeight: '1.4' }}>{msg.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Invoice' && (
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '10px', padding: '24px', backgroundColor: '#fafbfc' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e5e7eb', paddingBottom: '16px', marginBottom: '16px' }}>
              <div>
                <span style={{ fontSize: '14px', fontWeight: '700', color: '#111827', display: 'block' }}>Invoice INV-{order.id}</span>
                <span style={{ fontSize: '11px', color: '#9ca3af' }}>Issued: {order.date}</span>
              </div>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#10b981', padding: '4px 8px', borderRadius: '4px', backgroundColor: '#e6f9ed' }}>Paid In Full</span>
            </div>
            
            <div style={{ fontSize: '12px', color: '#4b5563', marginBottom: '16px' }}>
              <span style={{ fontWeight: '700', display: 'block', color: '#1f2937', marginBottom: '4px' }}>Bill To:</span>
              <span>{order.company}</span><br />
              <span>Attn: {order.contact.name}</span><br />
              <span>{order.contact.email}</span>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e5e7eb', textAlign: 'left', color: '#9ca3af', fontWeight: '600' }}>
                  <th style={{ padding: '8px 0' }}>Item Description</th>
                  <th style={{ padding: '8px 0', textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '8px 0' }}>
                      <span style={{ fontWeight: '700', color: '#1f2937', display: 'block' }}>{item.name}</span>
                      <span style={{ color: '#9ca3af', fontSize: '11px' }}>{item.description}</span>
                    </td>
                    <td style={{ padding: '8px 0', textAlign: 'right', fontWeight: '700' }}>${item.price.toFixed(2)}</td>
                  </tr>
                ))}
                <tr>
                  <td style={{ padding: '12px 0 4px', fontWeight: '700', color: '#1f2937' }}>Subtotal</td>
                  <td style={{ padding: '12px 0 4px', textAlign: 'right', fontWeight: '700' }}>${totalPrice.toFixed(2)}</td>
                </tr>
                <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                  <td style={{ padding: '4px 0 12px', color: '#9ca3af' }}>Sales Tax (0%)</td>
                  <td style={{ padding: '4px 0 12px', textAlign: 'right', color: '#9ca3af' }}>$0.00</td>
                </tr>
                <tr style={{ fontSize: '14px', fontWeight: '700', color: '#1f2937' }}>
                  <td style={{ padding: '12px 0' }}>Total Due</td>
                  <td style={{ padding: '12px 0', textAlign: 'right', color: 'var(--primary-color)' }}>${totalPrice.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Sales Receipt' && (
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '10px', padding: '24px', backgroundColor: '#fafbfc' }}>
            <span style={{ fontSize: '14px', fontWeight: '700', color: '#111827', display: 'block', marginBottom: '16px' }}>Transaction Receipt</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px', color: '#4b5563' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #e5e7eb', paddingBottom: '8px' }}>
                <span>Transaction Reference</span>
                <span style={{ fontWeight: '700', color: '#1f2937' }}>TXN-{(Number(order.id) * 3).toString().slice(0, 9)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #e5e7eb', paddingBottom: '8px' }}>
                <span>Payment Method</span>
                <span style={{ fontWeight: '700', color: '#1f2937' }}>Credit Card (Visa ending in 4242)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #e5e7eb', paddingBottom: '8px' }}>
                <span>Payment Date</span>
                <span style={{ fontWeight: '700', color: '#1f2937' }}>{order.date}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #e5e7eb', paddingBottom: '8px' }}>
                <span>Authorized Amount</span>
                <span style={{ fontWeight: '700', color: '#1f2937' }}>${totalPrice.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px' }}>
                <span>Status</span>
                <span style={{ fontWeight: '700', color: '#10b981' }}>SUCCESSFUL</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
