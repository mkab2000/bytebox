"use client";

import { toggleDarkMode } from "@/lib/utils";
import { Button } from "./ui/button";
import Image from "next/image";

const DarkModeToggleButton = () => {
  return (
    <Button type="submit" className="header-button brand" onClick={() => toggleDarkMode()}>
      <Image
        src="/assets/icons/night-mode.svg"
        alt="logo"
        width={24}
        height={24}
        className="w-"
      />
    </Button>
  );
}

export default DarkModeToggleButton;