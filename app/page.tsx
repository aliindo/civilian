
"use client";

import { useState } from "react";
import { supabase } from "./lib/supabase/client";
type Message = {
  id: number;
  name: string;
  text: string;
  time: string;
  mine?: boolean;
};

const initialMessages: Message[] = [
  { id: 1, name: "ARROW", text: "Anyone online?", time: "8:42 PM" },
  { id: 2, name: "GHOST", text: "Yeah, what's up?", time: "8:43 PM" },
  { id: 3, name: "YOU", text: "Welcome to CIVILIAN.", time: "8:44 PM", mine: true },
  { id: 4, name: "ARROW", text: "This looks clean.", time: "8:45 PM" },
];

const contacts = [
  { name: "ARROW", status: "Online", color: "bg-emerald-500" },
  { name: "GHOST", status: "Online", color: "bg-blue-500" },
  { name: "NOVA", status: "Away", color: "bg-amber-500" },
  { name: "RAVEN", status: "Offline", color: "bg-zinc-500" },
];

export default function Home() {
  const [active, setActive] = useState("GENERAL");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(initialMessages);

  function sendMessage() {
    if (!message.trim()) return;

    setMessages([
      ...messages,
      {
        id: Date.now(),
        name: "YOU",
        text: message.trim(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        mine: true,
      },
    ]);

    setMessage("");
  }
console.log("Supabase connected:", !!supabase);
  return (
    <main className="min-h-screen bg-[#090c0b] text-zinc-200 flex items-center justify-center p-3 md:p-6">
      <div className="w-full max-w-[1500px] h-[92vh] min-h-[600px] bg-[#101513] border border-white/[0.07] rounded-2xl overflow-hidden flex shadow-2xl">

        {/* Sidebar */}
        <aside className="w-[250px] shrink-0 bg-[#0d110f] border-r border-white/[0.06] flex flex-col max-md:hidden">

          <div className="h-[76px] px-6 flex items-center gap-3 border-b border-white/[0.06]">
            <div className="w-9 h-9 rounded-xl bg-emerald-400 text-black flex items-center justify-center font-black text-xl">
              C
            </div>
            <div>
              <h1 className="font-bold tracking-[0.2em] text-white">CIVILIAN</h1>
              <p className="text-[10px] text-zinc-500 tracking-widest">PRIVATE NETWORK</p>
            </div>
          </div>

          <div className="p-4">
            <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-600 mb-3">
              WORKSPACE
            </p>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
              <div className="w-9 h-9 rounded-lg bg-emerald-400/10 text-emerald-400 flex items-center justify-center font-bold">
                C
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">The Circle</p>
                <p className="text-xs text-zinc-500">Private space</p>
              </div>
              <span className="ml-auto text-zinc-600">⌄</span>
            </div>
          </div>

          <div className="px-4 mt-3">
            <div className="flex justify-between mb-3">
              <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-600">CHANNELS</p>
              <span className="text-zinc-600">+</span>
            </div>

            {["GENERAL", "ANNOUNCEMENTS", "RANDOM"].map((room) => (
              <button
                key={room}
                onClick={() => setActive(room)}
                className={`w-full text-left px-3 py-2.5 rounded-lg mb-1 text-xs tracking-wider transition ${
                  active === room
                    ? "bg-emerald-400/10 text-emerald-400"
                    : "text-zinc-500 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <span className="mr-2 text-base">#</span>
                {room}
              </button>
            ))}
          </div>

          <div className="px-4 mt-7">
            <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-600 mb-3">
              DIRECT MESSAGES
            </p>

            {contacts.map((contact) => (
              <button
                key={contact.name}
                onClick={() => setActive(contact.name)}
                className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg mb-1 ${
                  active === contact.name ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                }`}
              >
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-[#252e29] flex items-center justify-center text-xs font-bold text-zinc-300">
                    {contact.name[0]}
                  </div>
                  <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#0d110f] ${contact.color}`} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-medium text-zinc-300">{contact.name}</p>
                  <p className="text-[10px] text-zinc-600">{contact.status}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-auto p-4 border-t border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-400/15 text-emerald-400 flex items-center justify-center font-bold">
                Y
              </div>
              <div>
                <p className="text-xs font-semibold text-white">YOUR CODENAME</p>
                <p className="text-[10px] text-emerald-400">● Connected locally</p>
              </div>
              <span className="ml-auto text-zinc-600">⋯</span>
            </div>
          </div>
        </aside>

        {/* Chat area */}
        <section className="flex-1 min-w-0 flex flex-col">

          <header className="h-[76px] px-5 md:px-8 border-b border-white/[0.06] flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">#</span>
                <h2 className="font-bold text-sm tracking-widest text-white">{active}</h2>
              </div>
              <p className="text-[11px] text-zinc-600 mt-1">A private space for your circle</p>
            </div>
            <div className="flex items-center gap-4 text-zinc-500">
              <button title="Search">⌕</button>
              <button title="Members">♧</button>
              <button title="More">⋯</button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-5 md:p-8 space-y-6">
            <div className="text-center py-10">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-400/10 text-emerald-400 flex items-center justify-center text-2xl font-black">
                C
              </div>
              <h3 className="mt-4 text-white font-bold text-lg tracking-wider">
                Welcome to CIVILIAN
              </h3>
              <p className="text-xs text-zinc-600 mt-2">
                Your conversations belong to your circle.
              </p>
              <div className="w-20 h-px bg-white/10 mx-auto mt-6" />
            </div>

            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.mine ? "flex-row-reverse" : ""}`}>
                <div className="w-9 h-9 shrink-0 rounded-xl bg-[#202b25] flex items-center justify-center text-xs font-bold text-emerald-400">
                  {msg.name[0]}
                </div>
                <div className={`max-w-[75%] ${msg.mine ? "text-right" : ""}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-zinc-300">{msg.name}</span>
                    <span className="text-[10px] text-zinc-600">{msg.time}</span>
                  </div>
                  <p className={`text-sm leading-6 rounded-xl px-4 py-2.5 ${
                    msg.mine
                      ? "bg-emerald-400/10 text-emerald-100"
                      : "bg-white/[0.04] text-zinc-300"
                  }`}>
                    {msg.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 md:px-8 md:pb-7">
            <div className="flex items-center gap-3 bg-[#181f1b] border border-white/[0.08] rounded-xl px-4 py-3 focus-within:border-emerald-400/40">
              <span className="text-zinc-600 text-xl">+</span>
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
                placeholder={`Message #${active.toLowerCase()}...`}
                className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-zinc-600 min-w-0"
              />
              <button
                onClick={sendMessage}
                className="bg-emerald-400 hover:bg-emerald-300 text-black font-bold text-xs px-4 py-2 rounded-lg transition"
              >
                SEND
              </button>
            </div>
            <p className="text-center text-[10px] text-zinc-700 mt-3 tracking-wider">
              CIVILIAN · PRIVATE BY DESIGN
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
