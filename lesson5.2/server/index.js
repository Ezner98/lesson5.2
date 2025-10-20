const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let doneCount = 0;
let lastBooking = null;
let lastPayment = null;

app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from TechiFY Express backend!' });
});

app.post('/api/book', (req, res) => {
  lastBooking = req.body;
  console.log('Booking received:', lastBooking);
  res.json({ status: 'Booking saved', booking: lastBooking });
});

app.post('/api/payment', (req, res) => {
  lastPayment = req.body.paymentMethod;
  console.log('Payment method:', lastPayment);
  res.json({ status: 'Payment confirmed', paymentMethod: lastPayment });
});

app.post('/api/done-count', (req, res) => {
  doneCount += req.body.doneCount || 0;
  res.json({ status: 'Done count updated', doneCount });
});

app.get('/api/done-count', (req, res) => {
  res.json({ doneCount });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
