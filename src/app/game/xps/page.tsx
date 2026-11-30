"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { HomeButton } from "@/components/HomeButton";
import { DiscordButton } from "@/components/DiscordButton";

export default function XPSGame() {
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    document.title = "Lncvrt Games - Xytriza's GDPS";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        backButtonRef.current?.click();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="box text-center">
      <HomeButton refLink={backButtonRef} />
      <DiscordButton href="https://discord.gg/9Yg7NX2HtG" />
      <p className="text-4xl">Xytriza&apos;s GDPS</p>
      <p>
        XPS (aka Xytriza&apos;s GDPS) is a GDPS that was made in 2023 and still
        running to this day, with only one reset in early 2024.
      </p>
      <p>
        XPS has a fun community, with almost 1,000 levels. You will find a wide
        variety of content here.
      </p>
      <p className="text-2xl my-1">Downloads</p>
      <div className="downloads">
        <Link draggable={false} href="/game/xps/downloads">
          Android
        </Link>
        <Link draggable={false} href="/download">
          Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  );
}
