"use client";
import { useRouter } from "next/navigation";
import ProductHeader from "./components/product-list/product-header";
import HeroSection from "./components/HeroSection";

export default function Home() {
  const router = useRouter();

  const onClick = () => {
    router.push("/products");
  };

  return (
    <>
      <ProductHeader />
      <HeroSection />
    </>
  );
}
