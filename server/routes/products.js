const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// 获取所有宠物商品
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;

    let query = supabase.from('pet_products').select('*').order('id');

    if (category) {
      query = query.eq('category', category);
    }

    const { data: products, error } = await query;

    if (error) throw error;

    res.json({
      success: true,
      products: products.map(product => ({
        id: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        price: product.price,
        rating: parseFloat(product.rating),
        description: product.description
      }))
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Failed to get products', message: error.message });
  }
});

// 获取单个商品详情
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: product, error } = await supabase
      .from('pet_products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({
      success: true,
      product: {
        id: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        price: product.price,
        rating: parseFloat(product.rating),
        description: product.description
      }
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Failed to get product', message: error.message });
  }
});

// 按分类获取商品
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;

    const { data: products, error } = await supabase
      .from('pet_products')
      .select('*')
      .eq('category', category)
      .order('id');

    if (error) throw error;

    res.json({
      success: true,
      category,
      products: products.map(product => ({
        id: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        price: product.price,
        rating: parseFloat(product.rating),
        description: product.description
      }))
    });
  } catch (error) {
    console.error('Get products by category error:', error);
    res.status(500).json({ error: 'Failed to get products by category', message: error.message });
  }
});

module.exports = router;
