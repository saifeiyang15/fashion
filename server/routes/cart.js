const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// 添加到购物车
router.post('/', async (req, res) => {
  try {
    const { userId, productId, quantity = 1 } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ error: 'userId and productId are required' });
    }

    // 检查商品是否已在购物车
    const { data: existingItem, error: fetchError } = await supabase
      .from('shopping_cart')
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') {
      throw fetchError;
    }

    let cartItem;

    if (existingItem) {
      // 更新数量
      const { data: updatedItem, error: updateError } = await supabase
        .from('shopping_cart')
        .update({
          quantity: existingItem.quantity + quantity,
          updated_at: new Date().toISOString()
        })
        .eq('id', existingItem.id)
        .select(`
          *,
          pet_products (*)
        `)
        .single();

      if (updateError) throw updateError;
      cartItem = updatedItem;
    } else {
      // 添加新商品
      const { data: newItem, error: insertError } = await supabase
        .from('shopping_cart')
        .insert({
          user_id: userId,
          product_id: productId,
          quantity
        })
        .select(`
          *,
          pet_products (*)
        `)
        .single();

      if (insertError) throw insertError;
      cartItem = newItem;
    }

    res.json({
      success: true,
      cartItem: {
        id: cartItem.id,
        userId: cartItem.user_id,
        productId: cartItem.product_id,
        quantity: cartItem.quantity,
        product: cartItem.pet_products
      }
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ error: 'Failed to add to cart', message: error.message });
  }
});

// 获取用户的购物车
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data: cartItems, error } = await supabase
      .from('shopping_cart')
      .select(`
        *,
        pet_products (*)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      cartItems: cartItems.map(item => ({
        id: item.id,
        userId: item.user_id,
        productId: item.product_id,
        quantity: item.quantity,
        product: item.pet_products
      }))
    });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ error: 'Failed to get cart', message: error.message });
  }
});

// 更新购物车商品数量
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ error: 'Quantity must be at least 1' });
    }

    const { data: cartItem, error } = await supabase
      .from('shopping_cart')
      .update({
        quantity,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select(`
        *,
        pet_products (*)
      `)
      .single();

    if (error) throw error;

    res.json({
      success: true,
      cartItem: {
        id: cartItem.id,
        userId: cartItem.user_id,
        productId: cartItem.product_id,
        quantity: cartItem.quantity,
        product: cartItem.pet_products
      }
    });
  } catch (error) {
    console.error('Update cart item error:', error);
    res.status(500).json({ error: 'Failed to update cart item', message: error.message });
  }
});

// 删除购物车商品
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('shopping_cart')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Cart item deleted successfully'
    });
  } catch (error) {
    console.error('Delete cart item error:', error);
    res.status(500).json({ error: 'Failed to delete cart item', message: error.message });
  }
});

// 清空购物车
router.delete('/user/:userId/all', async (req, res) => {
  try {
    const { userId } = req.params;

    const { error } = await supabase
      .from('shopping_cart')
      .delete()
      .eq('user_id', userId);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Cart cleared successfully'
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ error: 'Failed to clear cart', message: error.message });
  }
});

module.exports = router;
