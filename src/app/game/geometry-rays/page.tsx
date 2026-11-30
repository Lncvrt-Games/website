"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { HomeButton } from "@/components/HomeButton";
import { DiscordButton } from "@/components/DiscordButton";

export default function GeometryRaysGameInfo() {
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    document.title = "Lncvrt Games - Geometry Rays";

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
      <DiscordButton href="https://discord.gg/dpkT256hWm" />
      <p className="text-4xl">Geometry Rays</p>
      <p>
        Geometry Rays is a small Geometry Dash fan game made by Puppet with a
        custom editor & online levels
      </p>
      <p className="text-2xl mt-4 mb-1">Screenshots</p>
      <Swiper
        modules={[Keyboard, Navigation]}
        navigation
        keyboard={{ enabled: true }}
        className="screenshots-gallery mx-auto max-w-240 w-[calc(100vw-64px)]"
      >
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/geometry-rays/main-menu.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/geometry-rays/editor.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/geometry-rays/playing.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
      </Swiper>
      <p className="text-2xl mt-4 mb-1">Stuff you can do in the browser</p>
      <div className="downloads">
        <Link draggable={false} href="/game/geometry-rays/chatroom">
          View the Chatroom!
        </Link>
      </div>
      <p className="text-2xl mt-4 mb-1">Other Links</p>
      <div className="downloads">
        <Link
          draggable={false}
          href="https://georays.puppet57.xyz/"
          target="_blank"
        >
          Official website
        </Link>
        <Link draggable={false} href="https://github.com/Geometry-Rays">
          GitHub
        </Link>
      </div>
      <p className="text-2xl my-1">Downloads</p>
      <div className="downloads">
        <Link draggable={false} href="/download">
          Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  );
}
