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

export default function BerryDashGameInfo() {
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    document.title = "Lncvrt Games - Berry Dash";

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
      <p className="text-4xl">Berry Dash</p>
      <p>
        Berry Dash is the first game Lncvrt ever made in Unity. The game is a
        simple but also complex game at the same time.
      </p>
      <p>
        Berry Dash has a Leaderboard System, Account System, Profiles, Icon
        marketplace, chatroom, custom mode, and more.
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
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/berry-dash/home.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/berry-dash/mode-select.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/berry-dash/playing.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/berry-dash/custom.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/berry-dash/stats.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/berry-dash/leaderboards.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/berry-dash/chatroom.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
      </Swiper>
      <p className="text-2xl mt-4 mb-1">Stuff you can do in the browser</p>
      <div className="downloads">
        <Link draggable={false} href="/game/berry-dash/icon-marketplace">
          View the Icon Marketplace! (can upload too)
        </Link>
        <Link draggable={false} href="/game/berry-dash/splash">
          View the Splash Texts! (can submit too)
        </Link>
        <Link draggable={false} href="/game/berry-dash/chatroom">
          View & interact with the Chatroom!
        </Link>
        <Link draggable={false} href="/game/berry-dash/leaderboards">
          View the Leaderboards!
        </Link>
      </div>
      <p className="text-2xl my-1">Downloads</p>
      <div className="downloads">
        <Link
          draggable={false}
          href="https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=berry-dash/Berry-Dash-26.1-android.apk"
        >
          Android
        </Link>
        <Link
          draggable={false}
          href="https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=berry-dash/Berry-Dash-26.1-ios.ipa"
        >
          iOS
        </Link>
        <Link draggable={false} href="/download">
          Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  );
}
