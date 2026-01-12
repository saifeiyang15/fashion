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
    { id: 1, name: '小白', type: 'dog', breed: '金毛', age: '2岁', gender: '公', image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400', location: '北京' },
    { id: 2, name: '咪咪', type: 'cat', breed: '英短', age: '1岁', gender: '母', image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400', location: '上海' },
    { id: 3, name: '旺财', type: 'dog', breed: '柯基', age: '3岁', gender: '公', image: 'https://images.unsplash.com/photo-1612536981610-2e8a36a0e5f1?w=400', location: '广州' },
    { id: 4, name: '橘子', type: 'cat', breed: '橘猫', age: '6个月', gender: '公', image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400', location: '深圳' },
    { id: 5, name: '豆豆', type: 'dog', breed: '泰迪', age: '1岁', gender: '母', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400', location: '杭州' },
    { id: 6, name: '雪球', type: 'cat', breed: '布偶', age: '2岁', gender: '母', image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400', location: '成都' }
  ];

  const filteredPets = selectedType === 'all' 
    ? pets 
    : pets.filter(pet => pet.type === selectedType);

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
            className="bg-white rounded-2xl overflow-hidden card-shadow smooth-transition flex hover-lift"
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
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-primary text-white py-2 rounded-full text-sm font-medium smooth-transition active:scale-95 hover:shadow-lg">
                  立即领养
                </button>
                <button className="w-10 h-10 border-2 border-primary text-primary rounded-full flex items-center justify-center smooth-transition active:scale-95 hover:scale-110">
                  <i className="far fa-heart animate-pulse"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PetAdoption;
