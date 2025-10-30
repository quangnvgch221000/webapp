const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProductSchema = new Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, default: 0, min: 0 },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  description: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
