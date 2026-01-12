const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// 用户登录或注册
router.post('/login', async (req, res) => {
  try {
    const { workid, name, headImg, email } = req.body;

    if (!workid || !name) {
      return res.status(400).json({ error: 'workid and name are required' });
    }

    // 检查用户是否已存在
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('workid', workid)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') {
      throw fetchError;
    }

    let user;

    if (existingUser) {
      // 用户已存在，更新用户信息
      const { data: updatedUser, error: updateError } = await supabase
        .from('users')
        .update({
          name: name || existingUser.name,
          head_img: headImg || existingUser.head_img,
          email: email || existingUser.email,
          updated_at: new Date().toISOString()
        })
        .eq('workid', workid)
        .select()
        .single();

      if (updateError) throw updateError;
      user = updatedUser;
    } else {
      // 创建新用户
      const { data: newUser, error: insertError } = await supabase
        .from('users')
        .insert({
          workid,
          name,
          head_img: headImg || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
          email
        })
        .select()
        .single();

      if (insertError) throw insertError;
      user = newUser;
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        workid: user.workid,
        name: user.name,
        headImg: user.head_img,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed', message: error.message });
  }
});

// 获取用户信息
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        workid: user.workid,
        name: user.name,
        headImg: user.head_img,
        email: user.email,
        createdAt: user.created_at
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user', message: error.message });
  }
});

// 更新用户信息
router.put('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, headImg, email } = req.body;

    const { data: user, error } = await supabase
      .from('users')
      .update({
        name,
        head_img: headImg,
        email,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;

    res.json({
      success: true,
      user: {
        id: user.id,
        workid: user.workid,
        name: user.name,
        headImg: user.head_img,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Failed to update user', message: error.message });
  }
});

// 用户登出（前端清除本地存储即可，这里仅作接口预留）
router.post('/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
});

module.exports = router;
