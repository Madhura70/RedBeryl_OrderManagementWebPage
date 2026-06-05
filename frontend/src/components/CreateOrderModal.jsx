import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function CreateOrderModal({ isOpen, onClose, onCreate }) {
  const [company, setCompany] = useState('');
  const [type, setType] = useState('Entity Formation');
  const [entityType, setEntityType] = useState('LLC');
  const [state, setState] = useState('Texas');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  
  // State for products receipt preview
  const [items, setItems] = useState([]);

  // Auto-generate items based on selected type and state
  useEffect(() => {
    let fee = 150.00;
    if (state === 'California') fee = 490.00;
    else if (state === 'Texas') fee = 300.00;
    else if (state === 'Florida') fee = 150.00;
    else if (state === 'Delaware') fee = 250.00;

    if (type === 'Entity Formation') {
      setItems([
        {
          name: `Articles of Organization - ${state} ${entityType}`,
          price: fee,
          description: `The filing fee for the application as per the state selected Government fee`
        },
        {
          name: "Registered Agent Service",
          price: 290.00,
          description: `Registered Agent Service for 1 Year in ${state}`
        }
      ]);
    } else if (type === 'Registered Agent') {
      setItems([
        {
          name: "Registered Agent Service",
          price: 290.00,
          description: `Registered Agent Service for 1 Year in ${state}`
        }
      ]);
    } else if (type === 'Family Formation' || type === 'Corporate Filing') {
      setItems([
        {
          name: `${type} Filing Fee`,
          price: fee,
          description: `Government and state filing fee for ${type}`
        }
      ]);
    }
  }, [type, entityType, state]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company || !contactName || !contactEmail) {
      alert('Please fill in Company Name, Contact Name, and Contact Email.');
      return;
    }

    const orderData = {
      company,
      type,
      entityType,
      state,
      contactName,
      contactPhone,
      contactEmail,
      items
    };

    onCreate(orderData);
    
    // Reset form
    setCompany('');
    setContactName('');
    setContactPhone('');
    setContactEmail('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Order</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            
            {/* Row 1: Company & State */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Company / Entity Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Acme Tech Solutions LLC"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Filing State</label>
                <select
                  className="form-control"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                >
                  <option value="Texas">Texas</option>
                  <option value="California">California</option>
                  <option value="Florida">Florida</option>
                  <option value="Delaware">Delaware</option>
                </select>
              </div>
            </div>

            {/* Row 2: Order Type & Entity Type */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Order Type</label>
                <select
                  className="form-control"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="Entity Formation">Entity Formation</option>
                  <option value="Family Formation">Family Formation</option>
                  <option value="Registered Agent">Registered Agent</option>
                  <option value="Corporate Filing">Corporate Filing</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Entity Type</label>
                <select
                  className="form-control"
                  value={entityType}
                  onChange={(e) => setEntityType(e.target.value)}
                >
                  <option value="LLC">LLC</option>
                  <option value="Corporation">Corporation</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Sole Proprietorship">Sole Proprietorship</option>
                </select>
              </div>
            </div>

            {/* Divider */}
            <div style={{ borderBottom: '1px solid #e5e7eb', margin: '8px 0' }} />
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#111827' }}>Primary Contact Information</span>

            {/* Row 3: Contact Name & Phone */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Contact Person Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. John Doe"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Contact Phone</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. 555-0199"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                />
              </div>
            </div>

            {/* Row 4: Contact Email */}
            <div className="form-group">
              <label className="form-label">Contact Email *</label>
              <input
                type="email"
                className="form-control"
                placeholder="e.g. john@acme.com"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                required
              />
            </div>

            {/* Items Summary preview */}
            <div style={{ background: '#f5f8ff', padding: '12px 16px', borderRadius: '8px', border: '1px solid #dbeafe' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#1e62d0', display: 'block', marginBottom: '8px' }}>
                Estimated Receipt Items Details
              </span>
              {items.map((item, index) => (
                <div key={index} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#374151', padding: '4px 0' }}>
                  <span>{item.name}</span>
                  <span style={{ fontWeight: '600' }}>${item.price.toFixed(2)}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '700', color: '#111827', marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #dbeafe' }}>
                <span>Total Budget Estimate</span>
                <span>${items.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</span>
              </div>
            </div>

          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Draft Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
