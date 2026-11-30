"use client";

import "./styles.css";
import { BackButton } from "@/components/BackButton";
import { DiscordButton } from "@/components/DiscordButton";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { BirdColor } from "../chatroom/page";
import axios from "axios";
import { GetIconForUser } from "@/util/bd";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import Dropdown from "@/components/Dropdown";

interface BaseEntry {
  id: number;
  username: string;
  value: number;
  icon: number;
  overlay: number;
  birdColor: BirdColor;
  overlayColor: BirdColor;
  customIcon: string | null;
}

interface Stats {
  highScore: string;
  totalNormalBerries: string;
  totalPoisonBerries: string;
  totalSlowBerries: string;
  totalUltraBerries: string;
  totalSpeedyBerries: string;
  totalCoinBerries: string;
  totalRandomBerries: string;
  totalAntiBerries: string;
  totalGoldenBerries: string;
  coins: string;
}

interface LeaderboardEntry extends BaseEntry {
  type: "leaderboard";
  value: number;
}

interface Account extends BaseEntry {
  type: "account";
  stats: Stats;
  xp: bigint;
}

export function calculateXP(
  normalBerries: bigint,
  poisonBerries: bigint,
  slowBerries: bigint,
  ultraBerries: bigint,
  speedyBerries: bigint,
  coinBerries: bigint,
  randomBerries: bigint,
  antiBerries: bigint,
  goldenBerries: bigint,
): bigint {
  let totalXp = 0n;
  totalXp += normalBerries;
  totalXp -= poisonBerries;
  totalXp -= slowBerries;
  totalXp += ultraBerries * 5n;
  totalXp += speedyBerries * 10n;
  totalXp += coinBerries * 10n;
  totalXp += randomBerries;
  totalXp -= antiBerries;
  totalXp += goldenBerries * 4n;

  if (totalXp < 0n) totalXp = 0n;
  return totalXp;
}

export function calculateLevel(xp: bigint): number {
  const levelDivisor = 50.0;

  const xpNumber = Number(xp);
  const discriminant = 95 * 95 + levelDivisor * 2 * xpNumber;
  const level = (-95 + Math.sqrt(discriminant)) / levelDivisor;
  return Math.floor(level) + 1;
}

function BerryDashLeaderboardsSuspence() {
  const [selected, setSelected] = useState<number>(-1);
  const [selectedBerryOption, setSelectedBerryOption] = useState<number>(0);
  const [gettingEntries, setGettingEntries] = useState<boolean>(false);
  const [entries, setEntries] = useState<(LeaderboardEntry | Account)[]>([]);
  const backButtonRef = useRef<HTMLAnchorElement>(null);
  const backButtonRef2 = useRef<HTMLButtonElement>(null);
  const params = useSearchParams();

  const Refresh = useCallback(async () => {
    setGettingEntries(true);
    try {
      if (selected == 3 || selected == 4) {
        const result = await axios.get("/api/berrydash/account?username=");
        if (result.data.success) {
          let accounts = result.data.data as Account[];

          accounts = accounts.map((acc) => {
            const xp = calculateXP(
              BigInt(acc.stats.totalNormalBerries),
              BigInt(acc.stats.totalPoisonBerries),
              BigInt(acc.stats.totalSlowBerries),
              BigInt(acc.stats.totalUltraBerries),
              BigInt(acc.stats.totalSpeedyBerries),
              BigInt(acc.stats.totalCoinBerries),
              BigInt(acc.stats.totalRandomBerries),
              BigInt(acc.stats.totalAntiBerries),
              BigInt(acc.stats.totalGoldenBerries),
            );
            return { ...acc, xp };
          });

          accounts.sort((a, b) => (b.xp > a.xp ? 1 : b.xp < a.xp ? -1 : 0));

          setEntries(accounts);
        }
      } else {
        const result = await axios.get(
          "/api/berrydash/leaderboard/" +
            (selected == 0
              ? "score"
              : selected == 1
                ? "berry?berry=" + selectedBerryOption
                : selected == 2
                  ? "coin"
                  : selected == 5
                    ? "legacy"
                    : "total"),
        );
        if (result.data.success) {
          setEntries(result.data.data as LeaderboardEntry[]);
        }
      }
    } catch {
      setEntries([]);
    }
    setGettingEntries(false);
  }, [selected, selectedBerryOption]);

  useEffect(() => {
    document.title = "Lncvrt Games - Berry Dash Leaderboards";

    if (!params.get("launcher")) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          backButtonRef.current?.click();
          backButtonRef2.current?.click();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [params]);

  useEffect(() => {
    if (selected != -1) setTimeout(() => Refresh(), 0);
  }, [selected, Refresh]);

  return (
    <div className="box">
      {selected == -1 ? (
        !params.get("launcher") && (
          <BackButton href="/game/berry-dash" refLink={backButtonRef} />
        )
      ) : (
        <BackButton
          onClick={() => {
            if (gettingEntries) return;
            setEntries([]);
            setSelectedBerryOption(0);
            setSelected(-1);
          }}
          refButton={backButtonRef2}
        />
      )}
      {!params.get("launcher") && <DiscordButton />}
      <p className="px-20 mb-2 -mt-2 text-center text-2xl">
        Berry Dash Leaderboards
      </p>
      {selected == -1 ? (
        <>
          <p className="text-center mt-4 text-xl">Select a Leaderboard</p>
          <div className="flex flex-col gap-2 mt-4 items-center justify-center">
            <button draggable={false} onClick={() => setSelected(0)}>
              Score Leaderboard
            </button>
            <button draggable={false} onClick={() => setSelected(1)}>
              Berry Leaderboard
            </button>
            <button draggable={false} onClick={() => setSelected(2)}>
              Coins Leaderboard
            </button>
            <button draggable={false} onClick={() => setSelected(3)}>
              Level Leaderboard
            </button>
            <button draggable={false} onClick={() => setSelected(4)}>
              Total XP Leaderboard
            </button>
            <button draggable={false} onClick={() => setSelected(5)}>
              Legacy Leaderboard
            </button>
            <button draggable={false} onClick={() => setSelected(6)}>
              Total Berries Leaderboard
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            {entries.map((item, index) => {
              const isAccount = "stats" in item;
              const isLeaderboard = "value" in item && !isAccount;

              return (
                <div
                  key={item.id}
                  className="leaderboard-entry flex justify-between items-center"
                >
                  <div className="flex items-center gap-1">
                    <Image
                      src={
                        !item.customIcon
                          ? `/api/berrydash/render-icon?icon=${
                              item.icon == 1
                                ? GetIconForUser(item.id)
                                : item.icon
                            }&overlay=${item.overlay}&birdR=${
                              item.birdColor[0]
                            }&birdG=${item.birdColor[1]}&birdB=${
                              item.birdColor[2]
                            }&overlayR=${item.overlayColor[0]}&overlayG=${
                              item.overlayColor[1]
                            }&overlayB=${item.overlayColor[2]}`
                          : `/api/berrydash/icon-marketplace/icon?id=${item.customIcon}&raw=true`
                      }
                      className="pointer-events-none scale-x-[-1]"
                      width={48}
                      height={48}
                      alt=""
                    />
                    <p>
                      {item.username} (#{index + 1})
                    </p>
                  </div>

                  {isLeaderboard ? (
                    <p>
                      {selected === 1 || selected === 6
                        ? "Berries"
                        : selected === 2
                          ? "Coins"
                          : "Score"}
                      : {item.value.toLocaleString("en-US")}
                    </p>
                  ) : isAccount ? (
                    <p>
                      {selected === 3 ? "Level" : "XP"}:{" "}
                      {selected === 3
                        ? calculateLevel(item.xp).toLocaleString("en-US")
                        : item.xp.toLocaleString("en-US")}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
          {selected == 1 && (
            <div className="flex justify-center -mb-4 mt-2">
              <Dropdown
                value={String(selectedBerryOption)}
                options={[
                  { label: "Normal Berry", value: "0" },
                  { label: "Poison Berry", value: "1" },
                  { label: "Slow Berry", value: "2" },
                  { label: "Ultra Berry", value: "3" },
                  { label: "Speedy Berry", value: "4" },
                  { label: "Coin Berry", value: "5" },
                  { label: "Random Berry", value: "6" },
                  { label: "Anti Berry", value: "7" },
                  { label: "Golden Berry", value: "8" },
                ]}
                onChange={(val) => setSelectedBerryOption(Number(val))}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function BerryDashLeaderboards() {
  return (
    <Suspense
      fallback={<p className="px-8 -mt-2 -mb-2 text-center">Loading...</p>}
    >
      <BerryDashLeaderboardsSuspence />
    </Suspense>
  );
}
