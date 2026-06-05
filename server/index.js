const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

// Helper function to read database
function readDB() {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading DB file, returning empty state:', error);
    return { orders: [] };
  }
}

// Helper function to write database
function writeDB(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to DB file:', error);
  }
}

// API - Get all orders with filtering, sorting and search
app.get('/api/orders', (req, res) => {
  const db = readDB();
  let filteredOrders = [...db.orders];

  const { state, status, type, search, sortBy } = req.query;

  // Search filter (searches in order ID, company name, type, and state)
  if (search) {
    const q = search.toLowerCase();
    filteredOrders = filteredOrders.filter(order => 
      order.id.toLowerCase().includes(q) ||
      order.company.toLowerCase().includes(q) ||
      order.type.toLowerCase().includes(q) ||
      order.state.toLowerCase().includes(q)
    );
  }

  // Filter by state
  if (state && state !== 'all') {
    filteredOrders = filteredOrders.filter(order => 
      order.state.toLowerCase() === state.toLowerCase()
    );
  }

  // Filter by status
  if (status && status !== 'all') {
    filteredOrders = filteredOrders.filter(order => 
      order.status.toLowerCase() === status.toLowerCase()
    );
  }

  // Filter by type
  if (type && type !== 'all') {
    filteredOrders = filteredOrders.filter(order => 
      order.type.toLowerCase() === type.toLowerCase()
    );
  }

  // Sorting
  if (sortBy) {
    if (sortBy === 'date_asc') {
      filteredOrders.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'date_desc') {
      filteredOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'id_asc') {
      filteredOrders.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
    } else if (sortBy === 'id_desc') {
      filteredOrders.sort((a, b) => b.id.localeCompare(a.id, undefined, { numeric: true }));
    } else if (sortBy === 'company_asc') {
      filteredOrders.sort((a, b) => a.company.localeCompare(b.company));
    } else if (sortBy === 'company_desc') {
      filteredOrders.sort((a, b) => b.company.localeCompare(a.company));
    }
  } else {
    // Default: Sort by date descending
    filteredOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  res.json(filteredOrders);
});

// API - Get single order details
app.get('/api/orders/:id', (req, res) => {
  const db = readDB();
  const order = db.orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

// API - Create new order
app.post('/api/orders', (req, res) => {
  const db = readDB();
  const { 
    company, 
    type, 
    entityType, 
    state, 
    contactName, 
    contactPhone, 
    contactEmail, 
    items 
  } = req.body;

  if (!company || !type || !state) {
    return res.status(400).json({ error: 'Company, Type, and State are required fields.' });
  }

  // Generate a random order ID similar to the ones in screenshot
  const newId = String(Math.floor(1000000000000 + Math.random() * 9000000000000));
  
  const today = new Date().toISOString().split('T')[0];
  const dateFormatted = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const parsedItems = items && items.length > 0 ? items : [
    {
      name: `Filing Fee - ${type} (${state})`,
      price: 199.00,
      description: `Goverment and state processing fees for ${type}`
    }
  ];

  const newOrder = {
    id: newId,
    company,
    type,
    entityType: entityType || 'LLC',
    entityName: company,
    state,
    date: today,
    completionDate: 'N/A',
    placedBy: contactName || 'System Agent',
    accountManager: 'Pending Assignment',
    status: 'Draft', // starts as draft
    contact: {
      name: contactName || 'Jane Doe',
      phone: contactPhone || '123-456-7890',
      email: contactEmail || 'jane@example.com'
    },
    items: parsedItems,
    history: [
      {
        title: "ORDER CREATED",
        date: dateFormatted,
        description: "Order created successfully. Draft saved.",
        updatedBy: contactName || 'System Agent'
      }
    ]
  };

  db.orders.unshift(newOrder); // Add to the top
  writeDB(db);

  res.status(201).json(newOrder);
});

// API - Delete all draft orders
app.delete('/api/orders/drafts', (req, res) => {
  const db = readDB();
  const initialCount = db.orders.length;
  db.orders = db.orders.filter(order => order.status.toLowerCase() !== 'draft');
  const deletedCount = initialCount - db.orders.length;
  
  writeDB(db);
  res.json({ message: `Successfully deleted ${deletedCount} draft orders.`, deletedCount });
});

// Start the server
app.listen(PORT, () => {
  console.log(`vState Orders backend running on port ${PORT}`);
});
