import React, { useState } from 'react';

const PetOutfit = () => {
  const [selectedCategory, setSelectedCategory] = useState('clothes');

  const categories = [
    { id: 'clothes', name: '服装', icon: 'fa-tshirt' },
    { id: 'accessories', name: '配饰', icon: 'fa-gem' },
    { id: 'toys', name: '玩具', icon: 'fa-baseball-ball' },
    { id: 'food', name: '美食', icon: 'fa-bone' }
  ];

  const products = {
    clothes: [
      { id: 1, name: '可爱卫衣', image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400', price: '¥89', rating: 4.8 },
      { id: 2, name: '公主裙', image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400', price: '¥129', rating: 4.9 },
      { id: 3, name: '雨衣套装', image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400', price: '¥79', rating: 4.7 },
      { id: 4, name: '冬季棉衣', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400', price: '¥159', rating: 4.9 }
    ],
    accessories: [
      { id: 5, name: '蝴蝶结项圈', image: 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?w=400', price: '¥49', rating: 4.6 },
      { id: 6, name: '时尚墨镜', image: 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?w=400', price: '¥39', rating: 4.5 },
      { id: 7, name: '可爱发饰', image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400', price: '¥29', rating: 4.7 },
      { id: 8, name: '铃铛项链', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400', price: '¥59', rating: 4.8 }
    ],
    toys: [
      { id: 9, name: '互动飞盘', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400', price: '¥69', rating: 4.8 },
      { id: 10, name: '逗猫棒', image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400', price: '¥39', rating: 4.7 },
      { id: 11, name: '益智玩具', image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400', price: '¥89', rating: 4.9 },
      { id: 12, name: '发声球', image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400', price: '¥49', rating: 4.6 }
    ],
    food: [
      { id: 13, name: '营养罐头', image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400', price: '¥29', rating: 4.9 },
      { id: 14, name: '磨牙零食', image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400', price: '¥39', rating: 4.8 },
      { id: 15, name: '冻干肉粒', image: 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?w=400', price: '¥79', rating: 4.9 },
      { id: 16, name: '营养膏', image: 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?w=400', price: '¥59', rating: 4.7 }
    ]
  };

  return (
    <div className="px-4 pt-6 pb-4">
      <div className="mb-6 animate-slideInLeft">
        <h1 className="text-2xl font-bold gradient-text mb-2">宠物搭配</h1>
        <p className="text-sm text-gray-500">让爱宠更加时尚可爱</p>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 stagger-animation">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap smooth-transition ${
              selectedCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            <i className={`fas ${category.icon}`}></i>
            <span className="text-sm font-medium">{category.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 stagger-animation">
        {products[selectedCategory].map(product => (
          <div
            key={product.id}
            className="bg-white rounded-2xl overflow-hidden card-shadow smooth-transition hover-lift"
          >
            <div className="relative pb-[100%]">
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full flex items-center gap-1 shadow-md glass-effect">
                <i className="fas fa-star text-yellow-400 text-xs animate-pulse"></i>
                <span className="text-xs font-semibold text-gray-700">{product.rating}</span>
              </div>
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold text-gray-800 mb-2 line-clamp-1">
                {product.name}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-primary font-bold text-base">{product.price}</span>
                <button className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1.5 rounded-full text-xs font-medium smooth-transition active:scale-95 hover:shadow-lg">
                  加入购物车
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PetOutfit;
