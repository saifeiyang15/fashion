const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// 获取所有宠物
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;

    let query = supabase.from('pets').select('*').order('id');

    if (type && type !== 'all') {
      query = query.eq('type', type);
    }

    const { data: pets, error } = await query;

    if (error) throw error;

    res.json({
      success: true,
      pets: pets.map(pet => ({
        id: pet.id,
        name: pet.name,
        type: pet.type,
        breed: pet.breed,
        age: pet.age,
        gender: pet.gender,
        image: pet.image,
        location: pet.location,
        personality: pet.personality,
        hobbies: pet.hobbies || [],
        health: pet.health,
        description: pet.description
      }))
    });
  } catch (error) {
    console.error('Get pets error:', error);
    res.status(500).json({ error: 'Failed to get pets', message: error.message });
  }
});

// 获取单个宠物详情
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: pet, error } = await supabase
      .from('pets')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    if (!pet) {
      return res.status(404).json({ error: 'Pet not found' });
    }

    res.json({
      success: true,
      pet: {
        id: pet.id,
        name: pet.name,
        type: pet.type,
        breed: pet.breed,
        age: pet.age,
        gender: pet.gender,
        image: pet.image,
        location: pet.location,
        personality: pet.personality,
        hobbies: pet.hobbies || [],
        health: pet.health,
        description: pet.description
      }
    });
  } catch (error) {
    console.error('Get pet error:', error);
    res.status(500).json({ error: 'Failed to get pet', message: error.message });
  }
});

// 按类型获取宠物
router.get('/type/:type', async (req, res) => {
  try {
    const { type } = req.params;

    const { data: pets, error } = await supabase
      .from('pets')
      .select('*')
      .eq('type', type)
      .order('id');

    if (error) throw error;

    res.json({
      success: true,
      type,
      pets: pets.map(pet => ({
        id: pet.id,
        name: pet.name,
        type: pet.type,
        breed: pet.breed,
        age: pet.age,
        gender: pet.gender,
        image: pet.image,
        location: pet.location,
        personality: pet.personality,
        hobbies: pet.hobbies || [],
        health: pet.health,
        description: pet.description
      }))
    });
  } catch (error) {
    console.error('Get pets by type error:', error);
    res.status(500).json({ error: 'Failed to get pets by type', message: error.message });
  }
});

module.exports = router;
