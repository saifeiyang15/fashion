const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// 添加试穿记录
router.post('/', async (req, res) => {
  try {
    const { userId, outfitId } = req.body;

    if (!userId || !outfitId) {
      return res.status(400).json({ error: 'userId and outfitId are required' });
    }

    // 使用 ON CONFLICT 处理重复记录
    const { data: history, error } = await supabase
      .from('try_on_history')
      .upsert(
        {
          user_id: userId,
          outfit_id: outfitId,
          tried_at: new Date().toISOString()
        },
        {
          onConflict: 'user_id,outfit_id',
          ignoreDuplicates: false
        }
      )
      .select(`
        *,
        outfits (*)
      `)
      .single();

    if (error) throw error;

    res.json({
      success: true,
      history: {
        id: history.id,
        userId: history.user_id,
        outfitId: history.outfit_id,
        triedAt: history.tried_at,
        outfit: history.outfits
      }
    });
  } catch (error) {
    console.error('Add try-on history error:', error);
    res.status(500).json({ error: 'Failed to add try-on history', message: error.message });
  }
});

// 获取用户的试穿历史
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 10 } = req.query;

    const { data: history, error } = await supabase
      .from('try_on_history')
      .select(`
        *,
        outfits (*)
      `)
      .eq('user_id', userId)
      .order('tried_at', { ascending: false })
      .limit(parseInt(limit));

    if (error) throw error;

    res.json({
      success: true,
      history: history.map(item => ({
        id: item.id,
        userId: item.user_id,
        outfitId: item.outfit_id,
        triedAt: item.tried_at,
        outfit: item.outfits
      }))
    });
  } catch (error) {
    console.error('Get try-on history error:', error);
    res.status(500).json({ error: 'Failed to get try-on history', message: error.message });
  }
});

// 删除试穿记录
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('try_on_history')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Try-on history deleted successfully'
    });
  } catch (error) {
    console.error('Delete try-on history error:', error);
    res.status(500).json({ error: 'Failed to delete try-on history', message: error.message });
  }
});

// 清空用户的所有试穿历史
router.delete('/user/:userId/all', async (req, res) => {
  try {
    const { userId } = req.params;

    const { error } = await supabase
      .from('try_on_history')
      .delete()
      .eq('user_id', userId);

    if (error) throw error;

    res.json({
      success: true,
      message: 'All try-on history cleared successfully'
    });
  } catch (error) {
    console.error('Clear try-on history error:', error);
    res.status(500).json({ error: 'Failed to clear try-on history', message: error.message });
  }
});

module.exports = router;
