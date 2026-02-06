"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const hostname = window.location.hostname;
    const parts = hostname.split(".");

    // Extract subdomain from patterns like "username.shopolylife.com"
    // or "username.localhost" for local testing
    if (parts.length >= 3 && parts[0] !== "www") {
      // Production: username.shopolylife.com
      setUsername(parts[0]);
    } else if (parts.length === 2 && parts[1] === "localhost" && parts[0] !== "www") {
      // Local testing: username.localhost
      setUsername(parts[0]);
    }

    setMounted(true);
  }, []);

  const newUrl = username
    ? `${username}.thefrequencyawakening.com`
    : "thefrequencyawakening.com";

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
      style={{
        background: "linear-gradient(135deg, #2d3e50 0%, #3a5468 30%, #5d7a8c 55%, #8fb5a3 80%, #c8ddd4 100%)",
      }}
    >
      <main className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wide leading-tight">
          We&apos;ve Moved!
        </h1>

        <p className="text-lg md:text-xl text-white/90 italic leading-relaxed">
          ShopOlyLife is now part of The Frequency Awakening
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
          {mounted && username ? (
            <>
              <p className="text-white text-lg leading-relaxed">
                Your page at <span className="font-semibold">{username}.shopolylife.com</span> has moved to:
              </p>
              <p className="text-2xl md:text-3xl font-bold text-white break-all">
                {username}.thefrequencyawakening.com
              </p>
            </>
          ) : (
            <p className="text-white text-lg leading-relaxed">
              All ShopOlyLife pages have moved to The Frequency Awakening.
              <br />
              <span className="font-semibold">yourusername.shopolylife.com</span> is now at{" "}
              <span className="font-semibold">yourusername.thefrequencyawakening.com</span>
            </p>
          )}

          <p className="text-white/80 text-base leading-relaxed">
            All your information is still there &mdash; nothing has been lost.
            We apologize for any inconvenience, and we&apos;re excited about this step forward for our community.
          </p>

          <a
            href={mounted ? `https://${newUrl}` : "https://thefrequencyawakening.com"}
            className="inline-block mt-4 px-8 py-4 bg-white text-gray-800 font-semibold text-lg rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Visit Your New Site
          </a>
        </div>

        <p className="text-white/60 text-sm">
          Thank you for being part of our journey.
        </p>
      </main>
    </div>
  );
}
