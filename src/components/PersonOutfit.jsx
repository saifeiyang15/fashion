import React, { useState } from 'react';

const PersonOutfit = () => {
  const [selectedStyle, setSelectedStyle] = useState('casual');

  const styles = [
    { id: 'casual', name: '休闲风', icon: 'fa-tshirt' },
    { id: 'formal', name: '正式风', icon: 'fa-user-tie' },
    { id: 'sport', name: '运动风', icon: 'fa-running' },
    { id: 'street', name: '街头风', icon: 'fa-hat-cowboy' }
  ];

  const outfits = {
    casual: [
      { id: 1, name: '清新白T套装', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400', price: '¥299' },
      { id: 2, name: '牛仔休闲装', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', price: '¥399' },
      { id: 3, name: '舒适卫衣组合', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400', price: '¥349' },
      { id: 4, name: '简约条纹装', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400', price: '¥279' }
    ],
    formal: [
      { id: 5, name: '经典西装套装', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400', price: '¥899' },
      { id: 6, name: '优雅连衣裙', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400', price: '¥699' },
      { id: 7, name: '商务衬衫套装', image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=400', price: '¥599' },
      { id: 8, name: '职业套裙', image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400', price: '¥799' }
    ],
    sport: [
      { id: 9, name: '运动套装', image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400', price: '¥399' },
      { id: 10, name: '瑜伽健身装', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400', price: '¥329' },
      { id: 11, name: '跑步装备', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400', price: '¥449' },
      { id: 12, name: '篮球运动装', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400', price: '¥499' }
    ],
    street: [
      { id: 13, name: '潮流卫衣', image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400', price: '¥459' },
      { id: 14, name: '嘻哈风套装', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400', price: '¥599' },
      { id: 15, name: '复古夹克', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', price: '¥699' },
      { id: 16, name: '街头工装', image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400', price: '¥549' }
    ]
  };

  return (
    <div className="px-4 pt-6 pb-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">人物搭配</h1>
        <p className="text-sm text-gray-500">发现你的专属风格</p>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {styles.map(style => (
          <button
            key={style.id}
            onClick={() => setSelectedStyle(style.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap smooth-transition ${
              selectedStyle === style.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            <i className={`fas ${style.icon}`}></i>
            <span className="text-sm font-medium">{style.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {outfits[selectedStyle].map(outfit => (
          <div
            key={outfit.id}
            className="bg-white rounded-2xl overflow-hidden card-shadow smooth-transition"
          >
            <div className="relative pb-[120%]">
              <img
                src={outfit.image}
                alt={outfit.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <button className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                <i className="far fa-heart text-primary"></i>
              </button>
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-1">
                {outfit.name}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-primary font-bold">{outfit.price}</span>
                <button className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
                  <i className="fas fa-plus text-white text-xs"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PersonOutfit;
