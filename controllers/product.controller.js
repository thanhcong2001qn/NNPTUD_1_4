const Product = require('../schemas/product.schema');
const Inventory = require('../schemas/inventory.schema');

exports.createProduct = async (req, res, next) => {
  try {
    const { name, price, description } = req.body;

    if (!name || typeof name !== 'string') {
      return res.status(400).json({ message: 'name is required and must be a string' });
    }

    const createdProduct = await Product.create({
      name: name.trim(),
      price,
      description,
    });

    try {
      await Inventory.create({
        product: createdProduct._id,
      });
    } catch (inventoryError) {
      // Standalone MongoDB does not support transactions, so rollback manually.
      await Product.findByIdAndDelete(createdProduct._id);
      throw inventoryError;
    }

    return res.status(201).json({
      message: 'Create product successful',
      data: createdProduct,
    });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({ message: 'Product name already exists' });
    }

    return next(error);
  }
};
