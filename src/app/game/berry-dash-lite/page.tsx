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

export default function BerryDashLiteGameInfo() {
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    document.title = "Lncvrt Games - Berry Dash Lite";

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
      <p className="text-4xl">Berry Dash Lite</p>
      <p>
        Berry Dash Lite is based on Berry Dash, without any online stuff and
        only includes the game player, stats, and settings.
      </p>
      <p>Everything inside the game player can be found in the normal game.</p>
      <p>
        It exists as a option to play if you are somewhere without internet
        access but want to play Berry Dash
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
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/berry-dash-lite/playing.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/berry-dash-lite/stats.png"
            }
            width={960}
            height={540}
            alt=""
          />
        </SwiperSlide>
      </Swiper>
      <p className="text-2xl mt-4 mb-1">Downloads</p>
      <div className="downloads">
        <Link
          draggable={false}
          href="https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=berry-dash-lite/Berry-Dash-Lite-1.1-android.apk"
        >
          Android
        </Link>
        <Link
          draggable={false}
          href="https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=berry-dash-lite/Berry-Dash-Lite-1.1-ios.ipa"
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
