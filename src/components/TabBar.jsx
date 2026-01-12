import React from 'react';

const TabBar = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'person', icon: 'fa-user-tie', label: '人物搭配' },
    { id: 'adoption', icon: 'fa-heart', label: '宠物领养' },
    { id: 'pet', icon: 'fa-paw', label: '宠物搭配' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom glass-effect">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center flex-1 h-full smooth-transition ${
              activeTab === tab.id ? 'text-primary scale-110' : 'text-gray-400'
            }`}
          >
            <i className={`fas ${tab.icon} text-xl mb-1 ${activeTab === tab.id ? 'animate-bounce' : ''}`}></i>
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabBar;
