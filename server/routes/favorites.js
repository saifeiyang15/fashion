const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// 添加收藏
router.post('/', async (req, res) => {
  try {
    const { userId, itemType, itemId } = req.body;

    if (!userId || !itemType || !itemId) {
      return res.status(400).json({ error: 'userId, itemType and itemId are required' });
    }

    // 使用 ON CONFLICT 处理重复收藏
    const { data: favorite, error } = await supabase
      .from('favorites')
      .upsert(
        {
          user_id: userId,
          item_type: itemType,
          item_id: itemId,
          created_at: new Date().toISOString()
        },
        {
          onConflict: 'user_id,item_type,item_id',
          ignoreDuplicates: false
        }
      )
      .select()
      .single();

    if (error) throw error;

    res.json({
      success: true,
      favorite: {
        id: favorite.id,
        userId: favorite.user_id,
        itemType: favorite.item_type,
        itemId: favorite.item_id,
        createdAt: favorite.created_at
      }
    });
  } catch (error) {
    console.error('Add favorite error:', error);
    res.status(500).json({ error: 'Failed to add favorite', message: error.message });
  }
});

// 获取用户的收藏列表
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { itemType } = req.query;

    let query = supabase
      .from('favorites')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (itemType) {
      query = query.eq('item_type', itemType);
    }

    const { data: favorites, error } = await query;

    if (error) throw error;

    res.json({
      success: true,
      favorites: favorites.map(fav => ({
        id: fav.id,
        userId: fav.user_id,
        itemType: fav.item_type,
        itemId: fav.item_id,
        createdAt: fav.created_at
      }))
    });
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ error: 'Failed to get favorites', message: error.message });
  }
});

// 检查是否已收藏
router.get('/check', async (req, res) => {
  try {
    const { userId, itemType, itemId } = req.query;

    if (!userId || !itemType || !itemId) {
      return res.status(400).json({ error: 'userId, itemType and itemId are required' });
    }

    const { data: favorite, error } = await supabase
      .from('favorites')
      .select('*')
      .eq('user_id', userId)
      .eq('item_type', itemType)
      .eq('item_id', itemId)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw error;
    }

    res.json({
      success: true,
      isFavorited: !!favorite
    });
  } catch (error) {
    console.error('Check favorite error:', error);
    res.status(500).json({ error: 'Failed to check favorite', message: error.message });
  }
});

// 删除收藏
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Favorite deleted successfully'
    });
  } catch (error) {
    console.error('Delete favorite error:', error);
    res.status(500).json({ error: 'Failed to delete favorite', message: error.message });
  }
});

// 取消收藏（通过用户ID、类型和项目ID）
router.delete('/unfavorite', async (req, res) => {
  try {
    const { userId, itemType, itemId } = req.body;

    if (!userId || !itemType || !itemId) {
      return res.status(400).json({ error: 'userId, itemType and itemId are required' });
    }

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('item_type', itemType)
      .eq('item_id', itemId);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Unfavorited successfully'
    });
  } catch (error) {
    console.error('Unfavorite error:', error);
    res.status(500).json({ error: 'Failed to unfavorite', message: error.message });
  }
});

module.exports = router;
