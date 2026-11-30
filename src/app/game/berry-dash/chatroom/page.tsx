"use client";

import "./styles.css";
import { BackButton } from "@/components/BackButton";
import { DiscordButton } from "@/components/DiscordButton";
import { GetIconForUser } from "@/util/bd";
import { getCookie } from "@/util/cookie";
import { formatHumanTime } from "@/util/time";
import { faPencil, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface WSMessage {
  success: boolean;
  message: string | null;
  for: string;
  data: any;
}

export type BirdColor = [number, number, number];

interface Message {
  username: string;
  userId: number;
  content: string;
  id: number;
  icon: number;
  overlay: number;
  birdColor: BirdColor;
  overlayColor: BirdColor;
  customIcon: string | null;
  timestamp: number;
  editedAt: number;
  editing: boolean;
}

export default function BerryDashChatroom() {
  const [connected, setConnected] = useState<boolean>(false);
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [editing, setEditing] = useState<boolean>(false);
  const [token, setToken] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const backButtonRef = useRef<HTMLAnchorElement>(null);
  const params = useSearchParams();

  const messagesDiv = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState<string>("");

  useEffect(() => {
    document.title = "Lncvrt Games - Berry Dash Chatroom";

    const token = params.get("accountToken") ?? getCookie("accountToken", "-1");
    if (token !== "-1") {
      setTimeout(() => setLoggedIn(true), 0);
      setTimeout(() => setToken(token), 0);
    }

    const socket = new WebSocket("/api/ws");

    socket.onopen = () => {
      setConnected(true);
      socket.send(
        JSON.stringify({
          type: "connected_with_current_scene",
          sceneName: "ChatroomMenu",
          Requester: "BerryDashClient",
          ClientVersion: "26.1",
          ClientPlatform: "OSXPlayer",
          timestamp: Date.now(),
        }),
      );
      socket.send(
        JSON.stringify({
          type: "info_request",
          kind: "chatroom_messages",
          timestamp: Date.now(),
        }),
      );
    };

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data) as WSMessage;
      if (message.for == "info_request:chatroom_messages") {
        const messages = message.data as Message[];
        setMessages(messages);
      } else if (message.for == "upload:chatroom_message") {
        const msg = message.data as Message;
        setMessages((prev) => [...prev.slice(1), msg]);
      } else if (message.for == "delete:chatroom_message") {
        const msg = message.data.fillerMessage as Message;
        setMessages((prev) => {
          const updated = [msg, ...prev];
          return updated.filter((m) => m.id !== Number(message.data.id));
        });
      } else if (message.for == "edit:chatroom_message") {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === message.data.id
              ? {
                  ...msg,
                  content: message.data.newContent,
                  editedAt: Number(message.data.editedAt),
                }
              : msg,
          ),
        );
      }
    };

    socket.onclose = () => {
      setConnected(false);
      setMessages([]);
    };

    setTimeout(() => setWs(socket), 0);

    return () => {
      socket.close();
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
          <BackButton href="/game/berry-dash" refLink={backButtonRef} />
          <DiscordButton />
        </>
      )}
      <p className="px-8 mb-4 -mt-2 text-center text-2xl">
        Berry Dash Chatroom
      </p>
      {connected && (
        <>
          <div
            className="sub-box -m-4 mt-0 flex flex-col gap-2 max-h-[calc(100vh-204px)] overflow-y-auto"
            ref={messagesDiv}
          >
            {messages.map((item) => {
              return (
                <div key={item.id} className="message sub-box2">
                  <Image
                    src={
                      !item.customIcon
                        ? `/api/berrydash/render-icon?icon=${
                            item.icon == 1
                              ? GetIconForUser(item.userId)
                              : item.icon
                          }&overlay=${item.overlay}&birdR=${
                            item.birdColor[0]
                          }&birdG=${item.birdColor[1]}&birdB=${
                            item.birdColor[2]
                          }&overlayR=${item.overlayColor[0]}&overlayG=${
                            item.overlayColor[1]
                          }&overlayB=${item.overlayColor[2]}`
                        : "/api/berrydash/icon-marketplace/icon?id=" +
                          item.customIcon +
                          "&raw=true"
                    }
                    width={48}
                    height={48}
                    alt=""
                    className="pointer-events-none scale-x-[-1]"
                  />
                  <div>
                    {item.userId ==
                      Number(
                        params.get("accountId") ?? getCookie("accountId", "-1"),
                      ) && (
                      <div className="relative">
                        <div
                          className="actionbutton mr-5"
                          onClick={() => {
                            setMessages((prev) =>
                              prev.map((msg) =>
                                msg.id === item.id
                                  ? {
                                      ...msg,
                                      editing: !item.editing,
                                    }
                                  : msg,
                              ),
                            );
                            setEditing(true);
                            setInput(item.content);
                          }}
                        >
                          <FontAwesomeIcon
                            icon={faPencil}
                            className="text-[12px]"
                          />
                        </div>
                        <div
                          className="actionbutton -mr-1.5"
                          onClick={() => {
                            ws?.send(
                              JSON.stringify({
                                type: "delete",
                                kind: "chatroom_message",
                                data: {
                                  id: item.id,
                                  auth: token,
                                },
                                timestamp: Date.now(),
                              }),
                            );
                          }}
                        >
                          <FontAwesomeIcon
                            icon={faTrashCan}
                            className="text-[12px] text-red-500"
                          />
                        </div>
                      </div>
                    )}
                    <p>
                      {item.username}{" "}
                      <span className="text-[rgb(150,150,200)]">
                        {formatHumanTime(item.timestamp)}
                      </span>
                      {item.editedAt != 0 && (
                        <>
                          {" "}
                          <span className="text-[rgb(100,100,150)]">
                            (edited)
                          </span>
                        </>
                      )}
                    </p>
                    <p className="w-240 max-w-[calc(100vw-136px)] truncate select-text">
                      {item.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          {loggedIn ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setInput("");
                if (!editing) {
                  ws?.send(
                    JSON.stringify({
                      type: "upload",
                      kind: "chatroom_message",
                      data: {
                        content: input,
                        auth: token,
                      },
                      timestamp: Date.now(),
                    }),
                  );
                } else {
                  const id = messages.find((item) => item.editing === true)?.id;
                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === id
                        ? {
                            ...msg,
                            editing: false,
                          }
                        : msg,
                    ),
                  );
                  setEditing(false);
                  ws?.send(
                    JSON.stringify({
                      type: "edit",
                      kind: "chatroom_message",
                      data: {
                        id,
                        newContent: input,
                        auth: token,
                      },
                      timestamp: Date.now(),
                    }),
                  );
                }
              }}
              className="flex flex-row gap-2 -mb-4 mt-6"
            >
              <input
                type="text"
                className="w-full -ml-4 text-center"
                placeholder={
                  !editing ? "Enter a message to send..." : undefined
                }
                maxLength={60}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              ></input>
              <button draggable={false} className="-mr-4">
                {!editing ? "Send" : "Edit"}
              </button>
            </form>
          ) : (
            <p className="text-center -mb-4 mt-6">
              You must be logged in to send messages
            </p>
          )}
        </>
      )}
      {!connected && (
        <p className="text-center text-red-500">
          Not connected to the chatroom (most likely connecting)
        </p>
      )}
    </div>
  );
}
