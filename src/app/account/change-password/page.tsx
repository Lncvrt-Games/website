"use client";

import { DiscordButton } from "@/components/DiscordButton";
import axios from "axios";
import { BackButton } from "@/components/BackButton";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getCookie, setCookie } from "@/util/cookie";

export default function AccountChangePasswordPage() {
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  const [newPassword, setNewPassword] = useState<string>("");
  const [retypeNewPassword, setRetypeNewPassword] = useState<string>("");

  useEffect(() => {
    document.title = "Lncvrt Games - Change Account Password";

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
        {loading ? "Loading..." : "Change Lncvrt Games Account Password"}
      </p>
      {!loading && (
        <form
          className="flex flex-col gap-2"
          onSubmit={async (e) => {
            e.preventDefault();

            if (newPassword !== retypeNewPassword) {
              alert("Passwords must match");
              return;
            }

            try {
              const result = await axios.post(
                "/api/account/change-password",
                {
                  newPassword,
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
                router.push("/account");
              } else {
                alert(
                  "Failed to change password, error: " +
                    (result.data.message || "n/a"),
                );
              }
            } catch (e: any) {
              if (e.response) {
                alert(
                  "Failed to change password, error: " +
                    (e.response.data?.message ||
                      JSON.stringify(e.response.data)),
                );
              } else if (e.request) {
                alert("Failed to change password, no response from server.");
              } else {
                alert("Failed to change password, error: " + e.message);
              }
            }
          }}
        >
          <input
            id="new-password"
            name="new-password"
            placeholder="New password"
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <input
            id="retype-new-password"
            name="retype-new-password"
            placeholder="Re-type password"
            type="password"
            autoComplete="new-password"
            value={retypeNewPassword}
            onChange={(e) => setRetypeNewPassword(e.target.value)}
            required
          />
          <button draggable={false} type="submit">
            Change Password
          </button>
        </form>
      )}
    </div>
  );
}
