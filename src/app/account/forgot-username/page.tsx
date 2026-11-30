"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { DiscordButton } from "../../../components/DiscordButton";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { BackButton } from "@/components/BackButton";
import { getCookie } from "@/util/cookie";
import { useRouter } from "next/navigation";

export default function AccountForgotUsernamePage() {
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  const [token, setToken] = useState<string | null>(null);
  const [result, setResult] = useState<number>(-1);

  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    document.title = "Lncvrt Games - Forgot Account Username";

    const token = getCookie("accountToken", "-1");
    if (token !== "-1") {
      router.push("/account");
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
      <BackButton href="/account/login" refLink={backButtonRef} />
      <DiscordButton />
      <p className={`px-8 ${loading ? "-my-2" : "mb-4 -mt-2"} text-center`}>
        {loading
          ? "Loading..."
          : result == -1
            ? "Verify you are human to send a email with your username"
            : "Lncvrt Games Forgot Username"}
      </p>
      {!loading && (
        <>
          {result == -1 ? (
            <Turnstile
              siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
              onSuccess={async (token) => {
                setToken(token);
                setResult(0);
              }}
              onError={() => setResult(1)}
              className="flex justify-center"
            />
          ) : result == 0 ? (
            <form
              className="flex flex-col gap-2"
              onSubmit={async (e) => {
                e.preventDefault();

                try {
                  const result = await axios.post(
                    "/api/account/forgot-username",
                    {
                      token,
                      email: email,
                    },
                  );
                  if (result.data.success) {
                    setResult(2);
                  } else {
                    alert(
                      "Failed to request email, error: " +
                        (result.data.message || "n/a"),
                    );
                  }
                } catch (e: any) {
                  if (e.response) {
                    alert(
                      "Failed to request email, error: " +
                        (e.response.data?.message ||
                          JSON.stringify(e.response.data)),
                    );
                  } else if (e.request) {
                    alert("Failed to request email, no response from server.");
                  } else {
                    alert("Failed to request email, error: " + e.message);
                  }
                }
              }}
            >
              <input
                id="email"
                name="email"
                placeholder="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button draggable={false} type="submit">
                Send email
              </button>
            </form>
          ) : (
            (result == 1 || result == 2) && (
              <p className="mt-2 -mb-2 text-center text-sm">
                {result == 1
                  ? "Unable to verify captcha, please reload page."
                  : "An email has been sent. Please check your inbox."}
              </p>
            )
          )}
        </>
      )}
    </div>
  );
}
