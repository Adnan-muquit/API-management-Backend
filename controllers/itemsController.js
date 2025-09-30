const Item = require('../models/Item');


exports.getAll = async (req, res) => {
try {
const items = await Item.find().sort({ createdAt: -1 });
res.json(items);
} catch (err) { res.status(500).send('Server error'); }
};


exports.create = async (req, res) => {
try {
const item = new Item({ ...req.body, user: req.userId });
await item.save();
res.json(item);
} catch (err) { res.status(500).send('Server error'); }
};


exports.delete = async (req, res) => {
try {
const item = await Item.findById(req.params.id);
if (!item) return res.status(404).json({ msg: 'Not found' });
if (item.user.toString() !== req.userId) return res.status(401).json({ msg: 'Not authorized' });
await item.remove();
res.json({ msg: 'Deleted' });
} catch (err) { res.status(500).send('Server error'); }
};