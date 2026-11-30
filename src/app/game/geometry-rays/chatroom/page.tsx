"use client";

import "../../berry-dash/chatroom/styles.css";
import { BackButton } from "@/components/BackButton";
import { DiscordButton } from "@/components/DiscordButton";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface Message {
  username: string;
  content: string;
}

export default function GeometryRaysChatroom() {
  const [messages, setMessages] = useState<Message[]>([]);
  const backButtonRef = useRef<HTMLAnchorElement>(null);
  const params = useSearchParams();

  const messagesDiv = useRef<HTMLDivElement>(null);

  const refresh = async () => {
    const request = await axios.get(
      "https://georays-proxy.lncvrt.xyz/data/chat.txt",
    );
    const response = request.data as string;

    setMessages(
      response
        .trim()
        .split("\n")
        .filter((item) => {
          const [username, content] = item.split(": ");
          return (
            username &&
            content &&
            username.trim().length != 0 &&
            content.trim().length != 0
          );
        })
        .map((item) => {
          const [username, content] = item.split(": ");
          return {
            username,
            content,
          };
        }),
    );
  };

  useEffect(() => {
    document.title = "Lncvrt Games - Geometry Rays Chatroom";

    setTimeout(async () => await refresh(), 0);

    const interval = setInterval(() => {
      refresh();
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [params]);

  useEffect(() => {
    if (!params.get("launcher")) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          backButtonRef.current?.click();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [params]);

  useEffect(() => {
    if (messagesDiv.current) {
      messagesDiv.current.scrollTop = messagesDiv.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="box">
      {!params.get("launcher") && (
        <>
          <BackButton href="/game/geometry-rays" refLink={backButtonRef} />
          <DiscordButton />
        </>
      )}
      <p className="px-8 mb-4 -mt-2 text-center text-2xl">
        Geometry Rays Chatroom
      </p>
      <>
        <div
          className="sub-box -m-4 mt-0 flex flex-col gap-2 max-h-[calc(100vh-204px)] overflow-y-auto"
          ref={messagesDiv}
        >
          {messages.map((item, i) => {
            return (
              <div key={i} className="message sub-box2">
                <div>
                  <p>{item.username}</p>
                  <p className="w-240 max-w-[calc(100vw-136px)] truncate select-text">
                    {item.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </>
    </div>
  );
}
