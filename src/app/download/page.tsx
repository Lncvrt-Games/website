"use client";

import Link from "next/link";
import { HomeButton } from "../../components/HomeButton";
import { DiscordButton } from "../../components/DiscordButton";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { UAParser } from "ua-parser-js";
import Dropdown from "@/components/Dropdown";

export default function DownloadPage() {
  const [platform, setPlatform] = useState<string>("");
  const [version, setVersion] = useState<string | number | null>(null);
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    document.title = "Lncvrt Games - Download";
    (async () => {
      try {
        const result = await axios.get("/api/launcher/latest");
        setVersion(result.data);
      } catch {
        setVersion(-1);
      }
    })();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        backButtonRef.current?.click();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const parser = new UAParser(navigator.userAgent);
    const { os } = parser.getResult();

    queueMicrotask(() => {
      switch (os.name) {
        case "Windows":
          setPlatform("windows");
          break;
        case "macOS":
          setPlatform("macos");
          break;
        case "Linux":
          setPlatform("linux");
          break;
        case "iOS":
          setPlatform("ios");
          break;
        case "Android":
          setPlatform("android");
          break;
      }
    });
  }, []);

  return (
    <div className="box">
      <HomeButton refLink={backButtonRef} />
      <DiscordButton />
      <p className="text-center text-4xl">Downloads</p>
      <p className="text-center text-[18px] mb-2">
        The official downloads for Lncvrt Games Launcher
      </p>
      <div className="flex justify-center">
        <Dropdown
          value={platform}
          options={[
            { label: "Windows", value: "windows" },
            { label: "macOS", value: "macos" },
            { label: "Linux", value: "linux" },
            { label: "Android", value: "android" },
            { label: "iOS", value: "ios" },
          ]}
          onChange={(val) => setPlatform(String(val))}
        />
      </div>
      {(platform == "windows" || platform == "macos" || platform == "linux") &&
        (version === null || version === -1 ? (
          <p className="mt-2 text-center">
            {version === null ? "Loading" : "Failed to get latest version"}
          </p>
        ) : (
          <div className="downloads">
            {platform == "windows" && (
              <>
                <Link
                  draggable={false}
                  href={`https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-win-x64.msi`}
                >
                  Windows 64-bit (x64)
                </Link>
                <Link
                  draggable={false}
                  href={`https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-win-arm64.msi`}
                >
                  Windows ARM (arm64)
                </Link>
              </>
            )}
            {platform == "macos" && (
              <>
                <Link
                  draggable={false}
                  href={`https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-macos-arm64.dmg`}
                >
                  macOS Apple Silicon (M1, M2, etc.)
                </Link>
                <Link
                  draggable={false}
                  href={`https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-macos-x64.dmg`}
                >
                  macOS Intel (x64)
                </Link>
              </>
            )}
            {platform == "linux" && (
              <>
                <Link
                  draggable={false}
                  href={`https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-x64.deb`}
                >
                  Linux Debian-based (.deb, x64)
                </Link>
                <Link
                  draggable={false}
                  href={`https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-arm64.deb`}
                >
                  Linux Debian-based (.deb, arm64)
                </Link>
                <Link
                  draggable={false}
                  href={`https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-x64.rpm`}
                >
                  Linux Redhat-based (.rpm, x64)
                </Link>
                <Link
                  draggable={false}
                  href={`https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-arm64.rpm`}
                >
                  Linux Redhat-based (.deb, arm64)
                </Link>
              </>
            )}
          </div>
        ))}
      {!(
        platform == "windows" ||
        platform == "macos" ||
        platform == "linux"
      ) && (
        <p className="mt-2 text-center">
          Mobile releases can be found at the bottom of a games page here{" "}
          <Link draggable={false} href="/">
            here
          </Link>
          .
        </p>
      )}
    </div>
  );
}
