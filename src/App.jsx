import React, { useState } from 'react';
import TabBar from './components/TabBar';
import PersonOutfit from './components/PersonOutfit';
import PetAdoption from './components/PetAdoption';
import PetOutfit from './components/PetOutfit';

const App = () => {
  const [activeTab, setActiveTab] = useState('person');

  const renderContent = () => {
    switch (activeTab) {
      case 'person':
        return <PersonOutfit />;
      case 'adoption':
        return <PetAdoption />;
      case 'pet':
        return <PetOutfit />;
      default:
        return <PersonOutfit />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-light to-white pb-20">
      {renderContent()}
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default App;
