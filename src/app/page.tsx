import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { DiscordButton } from "../components/DiscordButton";
import { AccountButton } from "../components/AccountButton";

export const metadata: Metadata = {
  title: "Lncvrt Games - Home",
  description: "A collection of games made by Lncvrt and others",
};

export default function Home() {
  return (
    <div className="box">
      <AccountButton />
      <DiscordButton />
      <p className="text-center text-4xl">Lncvrt Games</p>
      <p className="text-center text-[18px] mb-4">
        A collection of games made by Lncvrt and others
      </p>
      <p className="text-center text-xl mt-2">Main Games</p>
      <div className="games-grid">
        <Link draggable={false} href="/game/berry-dash">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Berry Dash</span>
        </Link>
        <Link draggable={false} href="/game/triangles">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/triangles.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Triangles</span>
        </Link>
        <Link draggable={false} href="/game/geometry-rays">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/geometry-rays.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Geometry Rays</span>
        </Link>
        <Link draggable={false} href="/game/geometry-rays-lncvrt-edition">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/geometry-rays.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Geometry Rays: Lncvrt Edition</span>
        </Link>
      </div>
      <p className="text-center text-xl mt-2">Spinoffs</p>
      <div className="games-grid">
        <Link draggable={false} href="/game/berry-dash-lite">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-lite.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Berry Dash Lite</span>
        </Link>
        <Link draggable={false} href="/game/berry-dash-with-guns">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-with-guns.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Berry Dash with Guns</span>
        </Link>
        <Link draggable={false} href="/game/berry-dash-custom">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-custom.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Berry Dash Custom</span>
        </Link>
        <Link draggable={false} href="/game/berry-dash-godot-remake">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-godot-remake.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Berry Dash Godot Remake</span>
        </Link>
        <Link draggable={false} href="/game/berry-dash-with-guns-custom">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-with-guns-custom.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Berry Dash with Guns Custom</span>
        </Link>
        <Link draggable={false} href="/game/berry-dash-ultimate">
          <Image
            src={
              "https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-ultimate.png"
            }
            width={64}
            height={64}
            alt=""
          />
          <span>Berry Dash Ultimate</span>
        </Link>
      </div>
      <p className="text-center text-xl mt-2">GDPS&apos;s</p>
      <div className="games-grid">
        <Link draggable={false} href="/game/xps">
          <Image
            src={"https://cdn.lncvrt.xyz/xps/square.png"}
            width={64}
            height={64}
            alt=""
          />
          <span>XPS</span>
        </Link>
      </div>
      <p className="text-2xl mt-4 mb-1 text-center">
        Looking for launcher downloads?
      </p>
      <div className="downloads">
        <Link draggable={false} href="/download">
          Download for Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  );
}
