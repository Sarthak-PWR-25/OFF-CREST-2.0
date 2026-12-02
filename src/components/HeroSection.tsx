import React from 'react';
import { CampaignSlider } from './CampaignSlider';
import { ProductCategory } from '../data/catalog';

interface HeroSectionProps {
  onShopCollection: (category: 'All' | ProductCategory) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShopCollection }) => {
  return <CampaignSlider onShopCollection={onShopCollection} />;
};
