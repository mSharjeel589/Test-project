import Link from 'next/link'
import React from 'react'

export default function NavBar() {
  return (
    <div className="flex flex-row gap-8 text-black text-xl items-center justify-center">
      <Link href="/" className="hover:bg-black hover:text-white px-2 py-1 rounded">Home</Link>
      <Link href="/products" className="hover:bg-black hover:text-white px-2 py-1 rounded">Collection</Link>
      <Link href="#" className="hover:bg-black hover:text-white px-2 py-1 rounded">About</Link>
      <Link href="#" className="hover:bg-black hover:text-white px-2 py-1 rounded">Contact</Link>
    </div>
  );
}
