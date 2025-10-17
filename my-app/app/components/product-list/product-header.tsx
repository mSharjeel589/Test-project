"use client"
import React from "react";
import NavBar from "../NavBar";
import logo from "../../images/logo.svg";
import Cart from "../Cart";
import Link from "next/link";

export default function ProductHeader() {
  return (
    <>
      <div className="flex items-center justify-between gap-16 py-4 px-8 bg-transparent">
        <Link href={"./"}><img src={logo.src} alt="LOGO" /></Link>
        <NavBar />
        <Cart />
      </div>
    </>
  );
}
