const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Mock Data
let clients = [
    { id: 1, name: 'Acme Corp', email: 'contact@acme.com' },
    { id: 2, name: 'Globex', email: 'info@globex.com' }
];

let assets = [
    { id: 1, name: 'MacBook Pro', type: 'Hardware', serialNumber: 'MBP123', status: 'Assigned', clientId: 1 },
    { id: 2, name: 'Office 365 License', type: 'Software', serialNumber: 'OFF456', status: 'Active', clientId: 1 },
    { id: 3, name: 'Dell XPS', type: 'Hardware', serialNumber: 'DXP789', status: 'In Stock', clientId: null }
];

let tickets = [
    { id: 1, type: 'IT Support', subject: 'Login Issue', description: 'Cannot log into email', priority: 'High', status: 'Open', clientId: 1 },
    { id: 2, type: 'Hardware', subject: 'New Laptop Request', description: 'Need a new laptop for new hire', priority: 'Medium', status: 'Pending', clientId: 2 }
];

let billing = [
    { id: 1, clientId: 1, amount: 500, date: '2023-10-01', status: 'Paid', description: 'Monthly Support Fee' },
    { id: 2, clientId: 2, amount: 1200, date: '2023-10-05', status: 'Unpaid', description: 'Hardware Purchase' }
];

// Routes

// Clients
app.get('/api/clients', (req, res) => {
    res.json(clients);
});

// Assets
app.get('/api/assets', (req, res) => {
    res.json(assets);
});

app.post('/api/assets', (req, res) => {
    const newAsset = { id: assets.length + 1, ...req.body };
    assets.push(newAsset);
    res.status(201).json(newAsset);
});

// Tickets
app.get('/api/tickets', (req, res) => {
    res.json(tickets);
});

app.post('/api/tickets', (req, res) => {
    const newTicket = { id: tickets.length + 1, status: 'Open', ...req.body };
    tickets.push(newTicket);
    res.status(201).json(newTicket);
});

// Billing
app.get('/api/billing', (req, res) => {
    res.json(billing);
});

app.get('/', (req, res) => {
    res.send('IT Asset Manager API Running');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
