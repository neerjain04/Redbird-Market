// src/pages/Welcome/Welcome.jsx
import React from 'react';
import { auth } from '../../services/firebase';
import { welcomeStyles } from './styles';
import { useWelcomeData } from './useWelcomeData';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import MarketplaceSection from './MarketplaceSection';

const Welcome = () => {
  const user = auth.currentUser;
  
  const {
    filters,
    setFilters,
    search,
    setSearch,
    sort,
    setSort,
    filteredListings,
    loading
  } = useWelcomeData();

  return (
    <div style={welcomeStyles.container}>
      <HeroSection user={user} />
      <FeaturesSection />
      <MarketplaceSection
        loading={loading}
        filteredListings={filteredListings}
        filters={filters}
        setFilters={setFilters}
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
      />
    </div>
  );
};

export default Welcome;