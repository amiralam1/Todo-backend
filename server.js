require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Todo = require('./models/Todo');
const todoRoutes = require('./routes/todos');

const app = express();

// CLIENT_ORIGIN = comma-separated frontend URLs. If unset, all origins are allowed.
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') ?? '*' }));
app.use(express.json({ limit: '10kb' }));
app.use('/api/todos', todoRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  const badInput = err.name === 'ValidationError' || err.name === 'CastError';
  const status = badInput ? 400 : err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Server error' : err.message });
});

async function start() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Todo.syncIndexes(); // drops the old unique index on "id"
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log('Server running on port', PORT));
}

start().catch((error) => {
  console.error('Startup failed:', error);
  process.exit(1);
});
