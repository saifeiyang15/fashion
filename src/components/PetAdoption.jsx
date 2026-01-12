import React, { useState } from 'react';

const PetAdoption = () => {
  const [selectedType, setSelectedType] = useState('all');

  const types = [
    { id: 'all', name: '全部', icon: 'fa-paw' },
    { id: 'dog', name: '狗狗', icon: 'fa-dog' },
    { id: 'cat', name: '猫咪', icon: 'fa-cat' },
    { id: 'other', name: '其他', icon: 'fa-dove' }
  ];

  const pets = [
    { 
      id: 1, 
      name: '小白', 
      type: 'dog', 
      breed: '金毛寻回犬', 
      age: '2岁', 
      gender: '公', 
      image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400', 
      location: '北京',
      personality: '温顺友好',
      hobbies: ['玩飞盘', '游泳', '散步'],
      health: '已绝育、已疫苗',
      description: '性格温顺,喜欢和人亲近,非常适合家庭饲养'
    },
    { 
      id: 2, 
      name: '咪咪', 
      type: 'cat', 
      breed: '英国短毛猫', 
      age: '1岁', 
      gender: '母', 
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400', 
      location: '上海',
      personality: '安静优雅',
      hobbies: ['晒太阳', '玩逗猫棒', '睡觉'],
      health: '已绝育、已疫苗',
      description: '性格温柔,喜欢安静的环境,是完美的陪伴宠物'
    },
    { 
      id: 3, 
      name: '旺财', 
      type: 'dog', 
      breed: '威尔士柯基', 
      age: '3岁', 
      gender: '公', 
      image: 'https://images.unsplash.com/photo-1612536981610-2e8a36a0e5f1?w=400', 
      location: '广州',
      personality: '活泼好动',
      hobbies: ['追球', '跑步', '社交'],
      health: '已绝育、已疫苗',
      description: '精力充沛,喜欢运动,需要每天足够的活动量'
    },
    { 
      id: 4, 
      name: '橘子', 
      type: 'cat', 
      breed: '中华田园猫', 
      age: '6个月', 
      gender: '公', 
      image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400', 
      location: '深圳',
      personality: '调皮可爱',
      hobbies: ['爬高', '捉迷藏', '玩毛线球'],
      health: '已疫苗',
      description: '活泼好奇,喜欢探索,适合有耐心的主人'
    },
    { 
      id: 5, 
      name: '豆豆', 
      type: 'dog', 
      breed: '玩具贵宾犬', 
      age: '1岁', 
      gender: '母', 
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400', 
      location: '杭州',
      personality: '聪明伶俐',
      hobbies: ['学习技能', '玩玩具', '撒娇'],
      health: '已绝育、已疫苗',
      description: '聪明易训练,体型小巧,非常适合公寓饲养'
    },
    { 
      id: 6, 
      name: '雪球', 
      type: 'cat', 
      breed: '布偶猫', 
      age: '2岁', 
      gender: '母', 
      image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400', 
      location: '成都',
      personality: '温柔粘人',
      hobbies: ['被抱抱', '梳毛', '看窗外'],
      health: '已绝育、已疫苗',
      description: '性格温顺,喜欢和主人互动,是理想的家庭伴侣'
    }
  ];

  const [selectedPet, setSelectedPet] = useState(null);

  const filteredPets = selectedType === 'all' 
    ? pets 
    : pets.filter(pet => pet.type === selectedType);

  const handlePetClick = (pet) => {
    setSelectedPet(pet);
  };

  return (
    <div className="px-4 pt-6 pb-4">
      <div className="mb-6 animate-slideInLeft">
        <h1 className="text-2xl font-bold gradient-text mb-2">宠物领养</h1>
        <p className="text-sm text-gray-500">给它们一个温暖的家</p>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 stagger-animation">
        {types.map(type => (
          <button
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap smooth-transition ${
              selectedType === type.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            <i className={`fas ${type.icon}`}></i>
            <span className="text-sm font-medium">{type.name}</span>
          </button>
        ))}
      </div>

      <div className="space-y-4 stagger-animation">
        {filteredPets.map(pet => (
          <div
            key={pet.id}
            onClick={() => handlePetClick(pet)}
            className="bg-white rounded-2xl overflow-hidden card-shadow smooth-transition flex hover-lift cursor-pointer"
          >
            <div className="w-32 h-32 flex-shrink-0">
              <img
                src={pet.image}
                alt={pet.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-800">{pet.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    pet.gender === '公' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'
                  }`}>
                    {pet.gender}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-gray-600 mb-2">
                  <span className="flex items-center gap-1">
                    <i className="fas fa-tag"></i>
                    {pet.breed}
                  </span>
                  <span className="flex items-center gap-1">
                    <i className="fas fa-birthday-cake"></i>
                    {pet.age}
                  </span>
                  <span className="flex items-center gap-1">
                    <i className="fas fa-map-marker-alt"></i>
                    {pet.location}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-primary">
                  <i className="fas fa-heart"></i>
                  <span>{pet.personality}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePetClick(pet);
                  }}
                  className="flex-1 bg-primary text-white py-2 rounded-full text-sm font-medium smooth-transition active:scale-95 hover:shadow-lg"
                >
                  查看详情
                </button>
                <button 
                  onClick={(e) => e.stopPropagation()}
                  className="w-10 h-10 border-2 border-primary text-primary rounded-full flex items-center justify-center smooth-transition active:scale-95 hover:scale-110"
                >
                  <i className="far fa-heart animate-pulse"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPet && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedPet(null)}>
          <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-scaleIn" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img
                src={selectedPet.image}
                alt={selectedPet.name}
                className="w-full h-64 object-cover rounded-t-3xl"
              />
              <button
                onClick={() => setSelectedPet(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg smooth-transition active:scale-95"
              >
                <i className="fas fa-times text-gray-600"></i>
              </button>
              <div className="absolute bottom-4 left-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedPet.name}</h2>
                    <p className="text-sm text-gray-600">{selectedPet.breed}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedPet.gender === '公' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'
                  }`}>
                    {selectedPet.gender}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <i className="fas fa-info-circle text-primary"></i>
                  基本信息
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">年龄</p>
                    <p className="text-sm font-semibold text-gray-800">{selectedPet.age}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">所在地</p>
                    <p className="text-sm font-semibold text-gray-800">{selectedPet.location}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">性格</p>
                    <p className="text-sm font-semibold text-gray-800">{selectedPet.personality}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">健康状况</p>
                    <p className="text-sm font-semibold text-gray-800">{selectedPet.health}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <i className="fas fa-star text-primary"></i>
                  兴趣爱好
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedPet.hobbies.map((hobby, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <i className="fas fa-comment-dots text-primary"></i>
                  详细介绍
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4">
                  {selectedPet.description}
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button className="flex-1 bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-full text-lg font-semibold smooth-transition active:scale-98 hover:shadow-lg">
                  <i className="fas fa-heart mr-2"></i>
                  立即领养
                </button>
                <button className="w-14 h-14 border-2 border-primary text-primary rounded-full flex items-center justify-center smooth-transition active:scale-95 hover:scale-110">
                  <i className="fas fa-share-alt text-xl"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PetAdoption;
