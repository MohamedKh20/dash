const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const WebSocket = require('ws');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

const DATA_FILE = './data.json';

// WebSocket setup
const wss = new WebSocket.Server({ port: 3001 });
function broadcast(data) {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

// Helpers
function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// APIs
app.post('/attendance', (req, res) => {
  const { id, type, timestamp } = req.body;
  const data = readData();
  data.attendance.push({ id, type, timestamp });
  writeData(data);
  broadcast({ type: 'attendance', data: { id, type, timestamp } });
  res.json({ status: 'ok' });
});

app.post('/forms', (req, res) => {
  const { id, formType, details } = req.body;
  const data = readData();
  data.forms.push({ id, formType, details, timestamp: new Date().toISOString() });
  writeData(data);
  broadcast({ type: 'form', data: { id, formType, details } });
  res.json({ status: 'ok' });
});

app.get('/reports', (req, res) => {
  const data = readData();
  res.json(data);
});

app.listen(port, () => console.log(`Backend running on http://localhost:${port}`));
