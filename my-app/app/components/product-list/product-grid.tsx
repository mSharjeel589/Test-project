'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import ProductCard from './product-card';
import ProductUnavailable from './product-unavailable';

export default function ProductGrid() {
  const products = useSelector((state: RootState) => state.products);

  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard
            slug={product.slug}
            key={product.name}
            name={product.name}
            desc={product.desc}
            price={product.price}
            imgUrl={product.imgUrl.src}
          />
        ))
      ) : (
        <ProductUnavailable />
      )}
    </div>
  );
}
