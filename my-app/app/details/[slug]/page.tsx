"use client";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import Image from "next/image";

export default function Page() {
  const params = useParams();
  const slug = params?.slug;

  const products = useSelector((state: RootState) => state.products);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <div className="flex items-center p-4">
      <Image src={product.imgUrl} alt={product.name} width={200} height={200} />
      <div className="flex flex-col ml-4 text-black font-bold text-2xl">
        <h1>{product.name}</h1>
        <p className="text-gray-500 text-lg font-light">{product.desc}</p>
        <p>{product.price}</p>
      </div>
    </div>
  );
}
