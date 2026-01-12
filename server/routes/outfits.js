const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// 获取所有服装
router.get('/', async (req, res) => {
  try {
    const { style } = req.query;

    let query = supabase.from('outfits').select('*').order('id');

    if (style) {
      query = query.eq('style', style);
    }

    const { data: outfits, error } = await query;

    if (error) throw error;

    res.json({
      success: true,
      outfits: outfits.map(outfit => ({
        id: outfit.id,
        name: outfit.name,
        style: outfit.style,
        image: outfit.image,
        price: outfit.price,
        color: outfit.color,
        description: outfit.description
      }))
    });
  } catch (error) {
    console.error('Get outfits error:', error);
    res.status(500).json({ error: 'Failed to get outfits', message: error.message });
  }
});

// 获取单个服装详情
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: outfit, error } = await supabase
      .from('outfits')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    if (!outfit) {
      return res.status(404).json({ error: 'Outfit not found' });
    }

    res.json({
      success: true,
      outfit: {
        id: outfit.id,
        name: outfit.name,
        style: outfit.style,
        image: outfit.image,
        price: outfit.price,
        color: outfit.color,
        description: outfit.description
      }
    });
  } catch (error) {
    console.error('Get outfit error:', error);
    res.status(500).json({ error: 'Failed to get outfit', message: error.message });
  }
});

// 按风格获取服装
router.get('/style/:style', async (req, res) => {
  try {
    const { style } = req.params;

    const { data: outfits, error } = await supabase
      .from('outfits')
      .select('*')
      .eq('style', style)
      .order('id');

    if (error) throw error;

    res.json({
      success: true,
      style,
      outfits: outfits.map(outfit => ({
        id: outfit.id,
        name: outfit.name,
        style: outfit.style,
        image: outfit.image,
        price: outfit.price,
        color: outfit.color,
        description: outfit.description
      }))
    });
  } catch (error) {
    console.error('Get outfits by style error:', error);
    res.status(500).json({ error: 'Failed to get outfits by style', message: error.message });
  }
});

module.exports = router;
