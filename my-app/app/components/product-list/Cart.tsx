'use client'
import React, { use } from 'react'
import { FaShoppingCart } from "react-icons/fa";

export default function Cart() {
    return (
        <div className='hover:bg-black hover:text-white px-2 py-1 rounded cursor-pointer'>
            <FaShoppingCart size={40} />
        </div>
    )
}
