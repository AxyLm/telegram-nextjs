'use client';

import TelegramClientComponent from "@/components/TelegramClient";

export default function Home() {
  return (
    <div className={"pages"}>
      <header className="flex w-full h-12 flex-row justify-center items-center md:px-10 px-4 py-2">
      </header>
      <main>
        <div className="md:px-10 px-4">
          <TelegramClientComponent/>
        </div>
      </main>
    </div>
  );
}
