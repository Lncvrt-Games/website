"use client";

import { HomeButton } from "../../components/HomeButton";
import { DiscordButton } from "../../components/DiscordButton";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Dropdown from "@/components/Dropdown";

interface Version {
  id: string;
  displayName: string;
  releaseDate: number;
  game: number;
  downloads: Record<string, number>;
  executables: Record<string, string>;
  place: number;
  changelog: string | null;
  category: number;
  lastRevision: number;
}

interface Game {
  id: number;
  name: string;
  official: boolean;
  verified: boolean;
  developer: string | null;
  categoryNames: Record<string, string>;
}

interface VersionManifest {
  versions: Version[];
  games: Game[];
}

export default function GameDownloadsPage() {
  const [versionManifest, setVersionManifest] = useState<
    VersionManifest | 0 | -1
  >(0);
  const backButtonRef = useRef<HTMLAnchorElement>(null);
  const [game, setGame] = useState<number>(-1);

  useEffect(() => {
    document.title = "Lncvrt Games - Game Downloads";
    (async () => {
      try {
        const result = await axios.get("/api/launcher/versions");
        setVersionManifest(result.data);
      } catch {
        setVersionManifest(-1);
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

  const downloadFile = async (url: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = "";
    a.click();
  };

  const replaceName = (id: string) => {
    return id
      .replace("windows-x86", "Windows x86")
      .replace("windows-x64", "Windows x64")
      .replace("windows-arm64", "Windows ARM64")
      .replace("macos-x64", "MacOS x64")
      .replace("macos-arm64", "MacOS ARM64")
      .replace("macos-universal", "MacOS Universal")
      .replace("linux-x86", "Linux x86")
      .replace("linux-x64", "Linux x64")
      .replace("linux-ARM64", "Linux ARM64")
      .replace("android", "Android")
      .replace("ios", "iOS");
  };

  return (
    <div className="box">
      <HomeButton refLink={backButtonRef} />
      <DiscordButton />
      <p className="text-center text-2xl sm:text-4xl">Game Downloads</p>
      <p className="text-center text-sm sm:text-[18px] mb-2">
        The launcher&apos;s download sources, in a website!
      </p>
      {versionManifest == 0 || versionManifest == -1 ? (
        <p className="text-center">
          {versionManifest == 0 ? "Loading" : "Failed to get launcher manifest"}
        </p>
      ) : (
        <>
          <div>
            <p className="text-center">Game Filter</p>
            <div className="flex justify-center mb-2">
              <Dropdown
                value={String(game)}
                options={[
                  { label: "Off", value: "-1" },
                  ...versionManifest.games.map((g) => ({
                    label: g.name,
                    value: String(g.id),
                  })),
                ]}
                onChange={(val) => setGame(Number(val))}
                width={240}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {versionManifest.versions
              .filter((v) => {
                if (game == -1) return 1;
                if (game == v.game) return 1;
                return 0;
              })
              .map((v) => (
                <div key={v.game + "-" + v.id} className="sub-box">
                  <p className="text-center text-sm sm:text-base">
                    Downloads for {v.displayName}
                  </p>
                  <div className="flex flex-row flex-wrap gap-2 justify-center">
                    {Object.entries(v.downloads).map(([key, value]) => (
                      <button
                        draggable={false}
                        key={v.game + "-" + v.id + "-" + key}
                        className="text-sm sm:text-base"
                        onClick={async (e) => {
                          const btn = e.currentTarget;
                          btn.disabled = true;
                          const result = await axios.get(
                            `/api/launcher/download?downloadId=${value}&versionId=${v.id}`,
                          );
                          downloadFile(result.data.data.url);
                          btn.disabled = false;
                        }}
                      >
                        {replaceName(key)}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}
