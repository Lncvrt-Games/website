"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { DiscordButton } from "../../../components/DiscordButton";
import { HomeButton } from "../../../components/HomeButton";
import axios from "axios";
import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getCookie } from "@/util/cookie";

function AccountResetPasswordForm({ codeParam }: { codeParam: string }) {
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();
  const backButtonRef = useRef<HTMLAnchorElement>(null);

  const [token, setToken] = useState<string | null>(null);
  const [result, setResult] = useState<number>(-1);

  const [newPassword, setNewPassword] = useState<string>("");
  const [retypeNewPassword, setRetypeNewPassword] = useState<string>("");

  useEffect(() => {
    document.title = "Lncvrt Games - Reset Account Password";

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
      <HomeButton refLink={backButtonRef} />
      <DiscordButton />
      <p className={`px-8 ${loading ? "-my-2" : "mb-4 -mt-2"} text-center`}>
        {loading
          ? "Loading..."
          : result == -1
            ? "Verify you are human to reset your password"
            : "Lncvrt Games password reset"}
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

                if (newPassword !== retypeNewPassword) {
                  alert("Passwords must match");
                  return;
                }

                try {
                  const result = await axios.post(
                    "/api/account/reset-password",
                    {
                      token,
                      code: codeParam,
                      password: newPassword,
                    },
                  );
                  if (result.data.success) {
                    router.push("/account/login");
                  } else {
                    alert(
                      "Failed to reset password, error: " +
                        (result.data.message || "n/a"),
                    );
                  }
                } catch (e: any) {
                  if (e.response) {
                    alert(
                      "Failed to reset password, error: " +
                        (e.response.data?.message ||
                          JSON.stringify(e.response.data)),
                    );
                  } else if (e.request) {
                    alert("Failed to reset password, no response from server.");
                  } else {
                    alert("Failed to reset password, error: " + e.message);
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
                Update password
              </button>
            </form>
          ) : (
            result == 1 && (
              <p className="mt-2 -mb-2 text-center text-sm">
                Unable to verify captcha, please reload page.
              </p>
            )
          )}
        </>
      )}
    </div>
  );
}

export default function AccountResetPasswordPage() {
  return (
    <Suspense
      fallback={<p className="px-8 -mt-2 -mb-2 text-center">Loading...</p>}
    >
      <AccountResetPasswordPageWithParams />
    </Suspense>
  );
}

function AccountResetPasswordPageWithParams() {
  const params = useSearchParams();
  const code = params.get("code");

  if (!code)
    return (
      <div className="box">
        <HomeButton />
        <DiscordButton />
        <p className="px-8 -mt-2 -mb-2 text-center">No code provided</p>
      </div>
    );

  return <AccountResetPasswordForm codeParam={code} />;
}
