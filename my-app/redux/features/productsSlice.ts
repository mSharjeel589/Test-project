import { createSlice } from '@reduxjs/toolkit';
import product1 from '@/app/images/product1.svg';
import product2 from '@/app/images/product2.svg';
import product3 from '@/app/images/product3.svg';
import product4 from '@/app/images/product4.svg';
import product5 from '@/app/images/product5.svg';
import product6 from '@/app/images/product6.svg';
import { StaticImageData } from 'next/image';

export interface Product {
  slug: string;
  name: string;
  desc: string;
  price: string;
  imgUrl: StaticImageData;
}

const initialState: Product[] = [
  { slug: "product-1" ,name: "Product 1", desc: "This is product 1", price: "$10", imgUrl: product1 },
  { slug: "product-2" ,name: "Product 2", desc: "This is product 2", price: "$20", imgUrl: product2 },
  { slug: "product-3" ,name: "Product 3", desc: "This is product 3", price: "$30", imgUrl: product3 },
  { slug: "product-4" ,name: "Product 4", desc: "This is product 4", price: "$40", imgUrl: product4 },
  { slug: "product-5" ,name: "Product 5", desc: "This is product 5", price: "$50", imgUrl: product5 },
  { slug: "product-6" ,name: "Product 6", desc: "This is product 6", price: "$60", imgUrl: product6 },
];

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
  },
});

export default productsSlice.reducer;
