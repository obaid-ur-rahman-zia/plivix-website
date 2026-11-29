

"use client";
import Image from "next/image";
import React, { useState } from "react";
import Menu from "./Menu/Menu";

const NavHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="h-20 top-0 z-1 sticky rounded-b-4xl w-full flex items-center">
      <Menu/>
    </header>
  );
};

export default NavHeader;
