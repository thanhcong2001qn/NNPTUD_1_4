const mongoose = require('mongoose');
const Inventory = require('../schemas/inventory.schema');

function parsePositiveInteger(value) {
  const quantity = Number(value);

  if (!Number.isInteger(quantity) || quantity <= 0) {
    return null;
  }

  return quantity;
}

function validateProductAndQuantity(req, res) {
  const { product, quantity } = req.body;

  if (!mongoose.Types.ObjectId.isValid(product)) {
    res.status(400).json({ message: 'product must be a valid ObjectId' });
    return null;
  }

  const parsedQuantity = parsePositiveInteger(quantity);

  if (!parsedQuantity) {
    res.status(400).json({ message: 'quantity must be a positive integer' });
    return null;
  }

  return { product, quantity: parsedQuantity };
}

exports.getAllInventories = async (req, res, next) => {
  try {
    const inventories = await Inventory.find().populate('product').lean();
    return res.json({ data: inventories });
  } catch (error) {
    return next(error);
  }
};

exports.getInventoryById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'id must be a valid ObjectId' });
    }

    const inventory = await Inventory.findById(id).populate('product').lean();

    if (!inventory) {
      return res.status(404).json({ message: 'Inventory not found' });
    }

    return res.json({ data: inventory });
  } catch (error) {
    return next(error);
  }
};

exports.addStock = async (req, res, next) => {
  try {
    const payload = validateProductAndQuantity(req, res);

    if (!payload) {
      return;
    }

    const inventory = await Inventory.findOneAndUpdate(
      { product: payload.product },
      { $inc: { stock: payload.quantity } },
      { new: true }
    ).populate('product');

    if (!inventory) {
      return res.status(404).json({ message: 'Inventory not found by product' });
    }

    return res.json({ message: 'Add stock successful', data: inventory });
  } catch (error) {
    return next(error);
  }
};

exports.removeStock = async (req, res, next) => {
  try {
    const payload = validateProductAndQuantity(req, res);

    if (!payload) {
      return;
    }

    const inventory = await Inventory.findOneAndUpdate(
      {
        product: payload.product,
        stock: { $gte: payload.quantity },
      },
      { $inc: { stock: -payload.quantity } },
      { new: true }
    ).populate('product');

    if (!inventory) {
      return res.status(400).json({
        message: 'Inventory not found by product or stock is not enough',
      });
    }

    return res.json({ message: 'Remove stock successful', data: inventory });
  } catch (error) {
    return next(error);
  }
};

exports.reservation = async (req, res, next) => {
  try {
    const payload = validateProductAndQuantity(req, res);

    if (!payload) {
      return;
    }

    const inventory = await Inventory.findOneAndUpdate(
      {
        product: payload.product,
        stock: { $gte: payload.quantity },
      },
      { $inc: { stock: -payload.quantity, reserved: payload.quantity } },
      { new: true }
    ).populate('product');

    if (!inventory) {
      return res.status(400).json({
        message: 'Inventory not found by product or stock is not enough',
      });
    }

    return res.json({ message: 'Reservation successful', data: inventory });
  } catch (error) {
    return next(error);
  }
};

exports.sold = async (req, res, next) => {
  try {
    const payload = validateProductAndQuantity(req, res);

    if (!payload) {
      return;
    }

    const inventory = await Inventory.findOneAndUpdate(
      {
        product: payload.product,
        reserved: { $gte: payload.quantity },
      },
      { $inc: { reserved: -payload.quantity, soldCount: payload.quantity } },
      { new: true }
    ).populate('product');

    if (!inventory) {
      return res.status(400).json({
        message: 'Inventory not found by product or reserved is not enough',
      });
    }

    return res.json({ message: 'Sold successful', data: inventory });
  } catch (error) {
    return next(error);
  }
};
