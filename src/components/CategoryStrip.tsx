import React from 'react';
import { ProductCategory } from '../data/catalog';
import { CategoryCarousel } from './CategoryCarousel';

interface CategoryStripProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export const CategoryStrip: React.FC<CategoryStripProps> = ({ onSelectCategory }) => {
  return <CategoryCarousel onSelectCategory={onSelectCategory} />;
};
