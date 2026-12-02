import React from 'react';
import { FashionLookbook } from './FashionLookbook';
import { Product } from '../data/catalog';

interface LookbookSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const LookbookSection: React.FC<LookbookSectionProps> = ({ products, onSelectProduct }) => {
  return <FashionLookbook products={products} onSelectProduct={onSelectProduct} />;
};
