const router = require('express').Router();
const Todo = require('../models/Todo');

// Express 5 passes errors from async handlers to the error middleware
router.get('/', async (req, res) => {
  res.json(await Todo.find().sort({ createdAt: 1 }).lean());
});

router.post('/', async (req, res) => {
  const todo = await Todo.create({ todo: req.body?.todo });
  res.status(201).json(todo);
});

router.patch('/:id', async (req, res) => {
  const changes = {};
  if (req.body?.todo !== undefined) changes.todo = req.body.todo;
  if (req.body?.isCompleted !== undefined) changes.isCompleted = req.body.isCompleted;

  const todo = await Todo.findByIdAndUpdate(req.params.id, changes, {
    new: true,
    runValidators: true,
  });
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
});

// must stay above '/:id'
router.delete('/completed', async (req, res) => {
  await Todo.deleteMany({ isCompleted: true });
  res.status(204).end();
});

router.delete('/:id', async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.status(204).end();
});

module.exports = router;
