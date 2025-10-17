
import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({
  slug,
  name,
  desc,
  price,
  imgUrl,
}: {
  slug?: string;
  name?: string;
  desc?: string;
  price?: string;
  imgUrl?: string;
}) {

  return (
    <Link href={"/details/" + slug}
      className="border border-gray-300 rounded-lg p-4 w-60 flex flex-col items-start bg-white text-black font-bold"
      
    >
      <div className="w-full flex justify-center mb-2">
        <Image
          src={imgUrl || ""}
          alt={name || "Product Image"}
          width={150}
          height={150}
        />
      </div>
      <h2>{name}</h2>
      <p className="font-light text-gray-700">{desc}</p>
      <p>{price}</p>
    </Link>
  );
}
