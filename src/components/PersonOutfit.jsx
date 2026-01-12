import React, { useState, useEffect } from 'react';

const PersonOutfit = () => {
  const [selectedStyle, setSelectedStyle] = useState('casual');
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [currentWearing, setCurrentWearing] = useState(null);
  const [showAvatar, setShowAvatar] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [tryOnHistory, setTryOnHistory] = useState([]);

  useEffect(() => {
    const ONEDAY_CONFIG = window.ONEDAY_CONFIG || window.parent?.window?.ONEDAY_CONFIG;
    if (ONEDAY_CONFIG?.user) {
      setIsLoggedIn(true);
      setUserInfo(ONEDAY_CONFIG.user);
    }
  }, []);

  const styles = [
    { id: 'casual', name: '休闲风', icon: 'fa-tshirt' },
    { id: 'formal', name: '正式风', icon: 'fa-user-tie' },
    { id: 'sport', name: '运动风', icon: 'fa-running' },
    { id: 'street', name: '街头风', icon: 'fa-hat-cowboy' }
  ];

  const outfits = {
    casual: [
      { id: 1, name: '清新白T套装', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400', price: '¥299', color: '#FFFFFF' },
      { id: 2, name: '牛仔休闲装', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', price: '¥399', color: '#4A90E2' },
      { id: 3, name: '舒适卫衣组合', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400', price: '¥349', color: '#FFB6C1' },
      { id: 4, name: '简约条纹装', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400', price: '¥279', color: '#87CEEB' }
    ],
    formal: [
      { id: 5, name: '经典西装套装', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400', price: '¥899', color: '#2C3E50' },
      { id: 6, name: '优雅连衣裙', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400', price: '¥699', color: '#E74C3C' },
      { id: 7, name: '商务衬衫套装', image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=400', price: '¥599', color: '#3498DB' },
      { id: 8, name: '职业套裙', image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400', price: '¥799', color: '#34495E' }
    ],
    sport: [
      { id: 9, name: '运动套装', image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400', price: '¥399', color: '#FF6B6B' },
      { id: 10, name: '瑜伽健身装', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400', price: '¥329', color: '#9B59B6' },
      { id: 11, name: '跑步装备', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400', price: '¥449', color: '#1ABC9C' },
      { id: 12, name: '篮球运动装', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400', price: '¥499', color: '#F39C12' }
    ],
    street: [
      { id: 13, name: '潮流卫衣', image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400', price: '¥459', color: '#E67E22' },
      { id: 14, name: '嘻哈风套装', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400', price: '¥599', color: '#95A5A6' },
      { id: 15, name: '复古夹克', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', price: '¥699', color: '#8E44AD' },
      { id: 16, name: '街头工装', image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400', price: '¥549', color: '#16A085' }
    ]
  };

  const handleTryOn = (outfit) => {
    setCurrentWearing(outfit);
    setTryOnHistory(prev => {
      const newHistory = [outfit, ...prev.filter(item => item.id !== outfit.id)];
      return newHistory.slice(0, 10);
    });
    setSelectedOutfit(null);
  };

  const handleLogin = () => {
    const mockUser = {
      workid: 'demo001',
      name: '时尚达人',
      headImg: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200'
    };
    setIsLoggedIn(true);
    setUserInfo(mockUser);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserInfo(null);
    setTryOnHistory([]);
    setCurrentWearing(null);
  };

  return (
    <div className="px-4 pt-6 pb-4">
      <div className="mb-6 flex items-center justify-between animate-slideInLeft">
        <div>
          <h1 className="text-2xl font-bold gradient-text">人物搭配</h1>
          <p className="text-sm text-gray-500">发现你的专属风格</p>
        </div>
        {isLoggedIn ? (
          <div className="flex items-center gap-3 animate-slideInRight">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 bg-white rounded-full px-3 py-2 card-shadow smooth-transition active:scale-95 hover-lift"
            >
              <img
                src={userInfo?.headImg}
                alt={userInfo?.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-gray-800">{userInfo?.name}</span>
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogin}
            className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-full text-sm font-semibold smooth-transition active:scale-95 animate-pulse"
          >
            <i className="fas fa-sign-in-alt mr-2"></i>
            登录
          </button>
        )}
      </div>

      {showProfile && isLoggedIn && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowProfile(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative bg-gradient-to-br from-primary to-secondary p-6 rounded-t-3xl">
              <button
                onClick={() => setShowProfile(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
              >
                <i className="fas fa-times text-white"></i>
              </button>
              <div className="flex flex-col items-center text-white">
                <img
                  src={userInfo?.headImg}
                  alt={userInfo?.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg mb-4"
                />
                <h2 className="text-2xl font-bold mb-1">{userInfo?.name}</h2>
                <p className="text-sm opacity-90">ID: {userInfo?.workid}</p>
              </div>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <i className="fas fa-history text-primary"></i>
                  试穿记录
                </h3>
                {tryOnHistory.length > 0 ? (
                  <div className="space-y-3">
                    {tryOnHistory.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.price}</p>
                        </div>
                        <button
                          onClick={() => handleTryOn(item)}
                          className="bg-primary text-white px-3 py-1 rounded-full text-xs smooth-transition active:scale-95"
                        >
                          再次试穿
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">暂无试穿记录</p>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <i className="fas fa-heart text-primary text-xl"></i>
                    <span className="text-sm font-medium text-gray-800">我的收藏</span>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400"></i>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <i className="fas fa-shopping-bag text-primary text-xl"></i>
                    <span className="text-sm font-medium text-gray-800">购物车</span>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400"></i>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <i className="fas fa-cog text-primary text-xl"></i>
                    <span className="text-sm font-medium text-gray-800">设置</span>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400"></i>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full mt-6 bg-gray-100 text-gray-700 py-3 rounded-full text-sm font-semibold smooth-transition active:scale-98"
              >
                <i className="fas fa-sign-out-alt mr-2"></i>
                退出登录
              </button>
            </div>
          </div>
        </div>
      )}

      {showAvatar && isLoggedIn && (
        <div className="mb-6 bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-6 card-shadow animate-scaleIn">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">虚拟试衣间</h2>
            <button
              onClick={() => setCurrentWearing(null)}
              className="text-sm text-primary font-medium"
            >
              重置
            </button>
          </div>
          <div className="relative w-48 h-64 mx-auto animate-float">
            <svg viewBox="0 0 200 280" className="w-full h-full">
              <defs>
                <linearGradient id="skinGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#FFE4C4', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#FFDAB9', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <ellipse cx="100" cy="50" rx="35" ry="40" fill="url(#skinGradient)" />
              <circle cx="85" cy="45" r="4" fill="#2C3E50" />
              <circle cx="115" cy="45" r="4" fill="#2C3E50" />
              <path d="M 85 55 Q 100 60 115 55" stroke="#FF6B9D" strokeWidth="2" fill="none" strokeLinecap="round" />
              <ellipse cx="75" cy="48" rx="8" ry="6" fill="#FFB6C1" opacity="0.3" />
              <ellipse cx="125" cy="48" rx="8" ry="6" fill="#FFB6C1" opacity="0.3" />
              <path d="M 70 30 Q 100 20 130 30" fill="#2C3E50" />
              <rect 
                x="60" 
                y="90" 
                width="80" 
                height="100" 
                rx="15" 
                fill={currentWearing ? currentWearing.color : '#FFB6C1'}
                opacity="0.9"
              />
              <rect x="50" y="100" width="20" height="80" rx="10" fill={currentWearing ? currentWearing.color : '#FFB6C1'} opacity="0.8" />
              <rect x="130" y="100" width="20" height="80" rx="10" fill={currentWearing ? currentWearing.color : '#FFB6C1'} opacity="0.8" />
              <rect x="70" y="190" width="25" height="80" rx="12" fill="#4A90E2" opacity="0.8" />
              <rect x="105" y="190" width="25" height="80" rx="12" fill="#4A90E2" opacity="0.8" />
              <ellipse cx="82" cy="270" rx="15" ry="8" fill="#2C3E50" />
              <ellipse cx="118" cy="270" rx="15" ry="8" fill="#2C3E50" />
            </svg>
          </div>
          {currentWearing && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">当前穿着</p>
              <p className="text-base font-semibold text-gray-800">{currentWearing.name}</p>
            </div>
          )}
        </div>
      )}

      {!showProfile && selectedOutfit ? (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedOutfit(null)}>
          <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img
                src={selectedOutfit.image}
                alt={selectedOutfit.name}
                className="w-full h-[60vh] object-cover rounded-t-3xl"
              />
              <button
                onClick={() => setSelectedOutfit(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
              >
                <i className="fas fa-times text-gray-600"></i>
              </button>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedOutfit.name}</h2>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold text-primary">{selectedOutfit.price}</span>
                <div className="flex gap-2">
                  <button className="w-12 h-12 border-2 border-primary text-primary rounded-full flex items-center justify-center smooth-transition active:scale-95">
                    <i className="far fa-heart text-xl"></i>
                  </button>
                  <button className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center smooth-transition active:scale-95">
                    <i className="fas fa-share-alt"></i>
                  </button>
                </div>
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">搭配详情</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-tshirt text-primary"></i>
                    <span>上衣: 优质棉质面料,舒适透气</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-socks text-primary"></i>
                    <span>裤装: 修身剪裁,展现完美身材</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-shoe-prints text-primary"></i>
                    <span>鞋履: 时尚百搭,舒适耐穿</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-gem text-primary"></i>
                    <span>配饰: 精致点缀,提升整体质感</span>
                  </div>
                </div>
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">尺码选择</h3>
                <div className="flex gap-2">
                  {['S', 'M', 'L', 'XL'].map(size => (
                    <button
                      key={size}
                      className="flex-1 py-2 border-2 border-gray-200 rounded-lg text-sm font-medium text-gray-700 smooth-transition active:border-primary active:text-primary"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => handleTryOn(selectedOutfit)}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-full text-lg font-semibold smooth-transition active:scale-98"
                >
                  <i className="fas fa-tshirt mr-2"></i>
                  试穿
                </button>
                <button className="flex-1 bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-full text-lg font-semibold smooth-transition active:scale-98">
                  <i className="fas fa-shopping-cart mr-2"></i>
                  购买
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {!showProfile && (
        <>
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 stagger-animation">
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

          <div className="grid grid-cols-2 gap-4 stagger-animation">
            {outfits[selectedStyle].map(outfit => (
              <div
                key={outfit.id}
                onClick={() => isLoggedIn ? setSelectedOutfit(outfit) : handleLogin()}
                className="bg-white rounded-2xl overflow-hidden card-shadow smooth-transition cursor-pointer hover-lift"
              >
                <div className="relative pb-[120%]">
                  <img
                    src={outfit.image}
                    alt={outfit.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <button className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md smooth-transition hover:scale-110 active:scale-95">
                    <i className="far fa-heart text-primary animate-pulse"></i>
                  </button>
                  {!isLoggedIn && (
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <div className="bg-white rounded-full px-4 py-2 flex items-center gap-2">
                        <i className="fas fa-lock text-primary"></i>
                        <span className="text-sm font-medium text-gray-800">登录试穿</span>
                      </div>
                    </div>
                  )}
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
        </>
      )}
    </div>
  );
};

export default PersonOutfit;
