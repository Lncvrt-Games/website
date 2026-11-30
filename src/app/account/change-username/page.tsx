"use client";

import { DiscordButton } from "@/components/DiscordButton";
import axios from "axios";
import { BackButton } from "@/components/BackButton";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getCookie, setCookie } from "@/util/cookie";

export default function AccountChangeUsernamePage() {
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  const [newUsername, setNewUsername] = useState<string>("");

  useEffect(() => {
    document.title = "Lncvrt Games - Change Account Username";

    const token = getCookie("accountToken", "-1");
    if (token === "-1") {
      router.push("/account/login");
    } else setTimeout(() => setLoading(false), 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        backButtonRef.current?.click();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  return (
    <div className="box">
      <BackButton href="/account" refLink={backButtonRef} />
      <DiscordButton />
      <p className={`px-8 ${loading ? "-my-2" : "mb-4 -mt-2"} text-center`}>
        {loading ? "Loading..." : "Change Lncvrt Games Account Username"}
      </p>
      {!loading && (
        <form
          className="flex flex-col gap-2"
          onSubmit={async (e) => {
            e.preventDefault();

            try {
              const result = await axios.post(
                "/api/account/change-username",
                {
                  newUsername,
                },
                {
                  headers: {
                    authorization: getCookie("accountToken", "-1"),
                  },
                },
              );
              if (result.data.success) {
                if (result.data.data)
                  setCookie("accountToken", result.data.data);
                setCookie("accountUsername", newUsername);
                router.push("/account");
              } else {
                alert(
                  "Failed to change username, error: " +
                    (result.data.message || "n/a"),
                );
              }
            } catch (e: any) {
              if (e.response) {
                alert(
                  "Failed to change username, error: " +
                    (e.response.data?.message ||
                      JSON.stringify(e.response.data)),
                );
              } else if (e.request) {
                alert("Failed to change username, no response from server.");
              } else {
                alert("Failed to change username, error: " + e.message);
              }
            }
          }}
        >
          <input
            id="new-username"
            name="new-username"
            placeholder="New username"
            type="username"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
            required
          />
          <button draggable={false} type="submit">
            Change Username
          </button>
        </form>
      )}
    </div>
  );
}
