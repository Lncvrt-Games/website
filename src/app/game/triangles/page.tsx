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

export default function TrianglesGameInfo() {
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    document.title = "Lncvrt Games - Triangles";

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
      <DiscordButton />
      <p className="text-4xl">Triangles</p>
      <p>Triangles is a Geometry Dash fan game made in the Unity Game Engine</p>
      <p>
        At the moment, it is in beta and stuff is subject to change. No mobile
        support until 1.0 release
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
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/triangles/home.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/triangles/created-levels.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/triangles/created-level-info.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/triangles/editor.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
      </Swiper>
      <p className="text-2xl mt-4 mb-1">Downloads</p>
      <div className="downloads">
        <Link draggable={false} href="/download">
          Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  );
}
