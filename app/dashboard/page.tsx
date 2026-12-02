
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase/client";

type Room = {
  id: string;
  name: string;
  icon: string;
};

type Message = {
  id: string;
  content: string;
  sender_id: string;
  created_at: string;
  sender_name?: string;
};

type Profile = {
  id: string;
  codename: string;
};

export default function DashboardPage() {
  const [codename, setCodename] = useState("Loading...");
  const [activeRoom, setActiveRoom] = useState("");
  const [rooms, setRooms] = useState<Room[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [userId, setUserId] = useState("");

  // Load user profile
  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setCodename("Not logged in");
        return;
      }

      setUserId(user.id);

      const { data, error } = await supabase
        .from("profiles")
        .select("codename")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("Profile error:", error);
        setCodename("Unknown");
        return;
      }

      setCodename(data?.codename ?? "Unknown");
    }

    loadProfile();
  }, []);

  // Load rooms
  useEffect(() => {
    async function loadRooms() {
      const { data, error } = await supabase
        .from("rooms")
        .select("id, name")
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Room loading error:", error);
        return;
      }

      const formattedRooms: Room[] = (data ?? []).map((room) => ({
        id: room.id,
        name: room.name,
        icon: "#",
      }));

      setRooms(formattedRooms);

      if (formattedRooms.length > 0) {
        setActiveRoom(formattedRooms[0].id);
      }
    }

    loadRooms();
  }, []);

  // Load messages and Realtime
  useEffect(() => {
    if (!activeRoom) return;

    let cancelled = false;

    async function loadMessages() {
      const { data, error } = await supabase
        .from("messages")
        .select("id, content, sender_id, created_at")
        .eq("room_id", activeRoom)
        .is("deleted_at", null)
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Message loading error:", error);
        return;
      }

      const { data: profiles, error: profileError } = await supabase
        .from("profiles")
        .select("id, codename");

      if (profileError) {
        console.error("Profile loading error:", profileError);
      }

      const profileList: Profile[] = profiles ?? [];

      const formattedMessages: Message[] = (data ?? []).map((msg) => ({
        ...msg,
        sender_name:
          profileList.find((profile) => profile.id === msg.sender_id)
            ?.codename ?? "Unknown",
      }));

      if (!cancelled) {
        setMessages(formattedMessages);
      }
    }

    loadMessages();

    const channel = supabase
      .channel(`messages-${activeRoom}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `room_id=eq.${activeRoom}`,
        },
        async (payload) => {
          const newMsg = payload.new as Message;

          const { data: senderProfile } = await supabase
            .from("profiles")
            .select("codename")
            .eq("id", newMsg.sender_id)
            .single();

          const formattedMessage: Message = {
            ...newMsg,
            sender_name: senderProfile?.codename ?? "Unknown",
          };

          setMessages((current) => {
            if (current.some((msg) => msg.id === formattedMessage.id)) {
              return current;
            }

            return [...current, formattedMessage];
          });
        }
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [activeRoom]);

  // Send message
  async function sendMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const content = newMessage.trim();

    if (!content || !userId || !activeRoom) return;

    const { error } = await supabase.from("messages").insert({
      room_id: activeRoom,
      sender_id: userId,
      content,
    });

    if (error) {
      console.error("Send message error:", error);
      return;
    }

    setNewMessage("");
  }

  return (
    <main className="flex min-h-screen bg-[#090d0b] text-white">
      <aside className="hidden w-64 border-r border-white/10 bg-[#0d120f] p-5 md:block">
        <h1 className="text-xl font-bold tracking-[0.2em] text-green-400">
          CIVILIAN
        </h1>

        <p className="mb-4 mt-10 text-xs uppercase tracking-widest text-gray-500">
          Workspace
        </p>

        <div className="space-y-2">
          {rooms.map((room) => (
            <button
              key={room.id}
              onClick={() => setActiveRoom(room.id)}
              className={`w-full rounded-lg px-3 py-3 text-left text-sm ${
                activeRoom === room.id
                  ? "bg-green-500/10 text-green-400"
                  : "text-gray-400 hover:bg-white/5"
              }`}
            >
              <span className="mr-3">{room.icon}</span>
              {room.name}
            </button>
          ))}
        </div>

        <div className="absolute bottom-6 left-5">
          <p className="text-sm text-gray-300">{codename}</p>
          <p className="mt-1 text-xs text-green-500">● Online</p>
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-white/10 px-6">
          <h2 className="font-semibold">
            # {rooms.find((room) => room.id === activeRoom)?.name ?? "Loading..."}
          </h2>

          <span className="text-xs text-gray-500">
            PRIVATE WORKSPACE
          </span>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-md rounded-xl p-3 ${
                message.sender_id === userId
                  ? "ml-auto bg-green-600/20"
                  : "bg-[#111713]"
              }`}
            >
              <div className="mb-1 text-xs font-semibold text-green-400">
                {message.sender_name ?? "Unknown"}
              </div>

              <p className="text-sm text-gray-200">{message.content}</p>

              <p className="mt-2 text-xs text-gray-500">
                {new Date(message.created_at).toLocaleTimeString()}
              </p>
            </div>
          ))}

          {messages.length === 0 && (
            <p className="text-center text-gray-500">
              No messages yet. Start the conversation!
            </p>
          )}
        </div>

        <footer className="border-t border-white/10 p-4">
          <form onSubmit={sendMessage} className="flex gap-3">
            <input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Message your room..."
              className="flex-1 rounded-lg border border-white/10 bg-[#111713] px-4 py-3 text-sm text-white outline-none focus:border-green-500"
            />

            <button
              type="submit"
              className="rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-500"
            >
              Send
            </button>
          </form>
        </footer>
      </section>
    </main>
  );
}
