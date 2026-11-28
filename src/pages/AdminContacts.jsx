
import { useEffect, useState } from "react";
import { onValue, ref, remove, update } from "firebase/database";
import { signOut } from "firebase/auth";
import { db, auth } from "../firebase";
import { contactCategories } from "../data/contactCategories";

import {
  Eye,
  Trash2,
  Mail,
  MailOpen,
  X,
  Inbox,
  CalendarDays,
  Phone,
  User,
  Tag
} from "lucide-react";

import { CircularProgress, Button } from "@mui/material";
import { Logout } from "@mui/icons-material";
import { NavLink, useNavigate } from "react-router-dom";

export default function AdminContacts() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("work");
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    const messagesRef = ref(db, `contacts/${activeTab}`);

    const unsubscribe = onValue(
      messagesRef,
      (snapshot) => {
        const data = snapshot.val();

        const list = data
          ? Object.entries(data).map(([id, message]) => ({
              id,
              ...message
            }))
          : [];

        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

        setMessages(list);
        setLoading(false);
      },
      (err) => {
        console.error("Messages loading error:", err);
        setError("Unable to load messages. Check your Firebase rules.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [activeTab]);

  const handleView = async (message) => {
    setSelectedMessage(message);

    if (message.status === "unread") {
      try {
        await update(
          ref(db, `contacts/${activeTab}/${message.id}`),
          { status: "read" }
        );

        setSelectedMessage((prev) =>
          prev ? { ...prev, status: "read" } : prev
        );
      } catch (err) {
        console.error("Read status update error:", err);
      }
    }
  };

  const handleDelete = async (message) => {
    const confirmed = window.confirm(
      `Delete the message from ${message.name}?`
    );

    if (!confirmed) return;

    try {
      await remove(ref(db, `contacts/${activeTab}/${message.id}`));

      if (selectedMessage?.id === message.id) {
        setSelectedMessage(null);
      }
    } catch (err) {
      console.error("Delete message error:", err);
      alert("Message could not be deleted.");
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return "Date unavailable";

    return new Date(timestamp).toLocaleString("en-PK", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  };

  const activeCategory = contactCategories.find(
    (item) => item.id === activeTab
  );

  const unreadCount = messages.filter(
    (message) => message.status === "unread"
  ).length;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/admin/login", { replace: true });
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <main className="min-h-screen bg-black px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">

        <header className="mb-10 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">

          <div>
            <p className="text-xs font-bold tracking-[4px] text-[#00B8E8]">
              PORTFOLIO CONTROL
            </p>

            <h1 className="mt-3 text-3xl font-bold">
              Contact <span className="text-[#00B8E8]">Manager.</span>
            </h1>

            <p className="mt-2 text-sm text-[#B9D1E2]">
              Manage and review all incoming contact inquiries.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-cyan-400 text-[#07111A]"
                    : "text-gray-300 hover:bg-white/5"
                }`
              }
            >
              <User size={19} />
              <span>View Website</span>
            </NavLink>

            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-cyan-400 text-[#07111A]"
                    : "text-gray-300 hover:bg-white/5"
                }`
              }
            >
              <Mail size={19} />
              <span>Add Projects</span>
            </NavLink>

            <Button
              onClick={handleLogout}
              startIcon={<Logout />}
              sx={{
                color: "#FF7777",
                border: "1px solid #FF7777",
                borderRadius: "9px",
                textTransform: "none"
              }}
            >
              Logout
            </Button>

          </div>
        </header>

        <div className="mb-9 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-cyan-400">
              Admin Dashboard
            </p>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Contact Messages
            </h1>

            <p className="mt-2 text-gray-400">
              Manage and review all incoming inquiries.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101923] px-5 py-3">
            <Inbox className="text-cyan-400" size={21} />

            <div>
              <p className="text-xs text-gray-400">
                Unread messages
              </p>

              <p className="text-xl font-bold">
                {unreadCount}
              </p>
            </div>
          </div>

        </div>

        <div className="mb-6 flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#01A0E9] p-3">

          {contactCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setActiveTab(category.id);
                setSelectedMessage(null);
              }}
              className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                activeTab === category.id
                  ? "bg-black text-white"
                  : "font-black text-black hover:bg-white hover:text-black"
              }`}
            >
              {category.label}
            </button>
          ))}

        </div>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#01A0E9]">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 px-5 py-5">

            <div>
              <h2 className="text-xl font-bold text-black">
                {activeCategory?.label || "Messages"}
              </h2>

              <p className="mt-1 text-sm text-black">
                {messages.length} message{messages.length !== 1 ? "s" : ""}
              </p>
            </div>

            <span className="rounded-lg bg-black px-3 py-2 text-sm font-semibold text-white">
              {unreadCount} unread
              <Inbox size={16} className="mb-1 ml-1 inline-block" />
            </span>

          </div>

          {error ? (
            <div className="p-10 text-center font-bold text-red-900">
              {error}
            </div>
          ) : loading ? (
            <div className="p-12 text-center">
              <CircularProgress
                sx={{ color: "#000" }}
                aria-label="Loading messages"
              />
            </div>
          ) : messages.length === 0 ? (
            <div className="p-14 text-center">
              <Inbox className="mx-auto mb-4 text-black" size={42} />

              <h3 className="text-lg font-bold text-black">
                No messages yet
              </h3>

              <p className="mt-2 text-sm text-black">
                Messages submitted under this category will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-black/10">

              {messages.map((message) => (
                <div
                  key={message.id}
                  className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 transition hover:bg-white/20"
                >

                  <div className="flex min-w-0 items-center gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black font-bold text-white">
                      {message.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div className="min-w-0">

                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate font-bold text-black">
                          {message.name || "Unknown User"}
                        </h3>

                        {message.status === "unread" && (
                          <span className="rounded-full bg-black px-2 py-1 text-[10px] font-bold uppercase text-white">
                            New
                          </span>
                        )}
                      </div>

                      <p className="mt-1 truncate text-sm font-bold text-black">
                        {message.email}
                      </p>

                      <p className="mt-1 text-sm font-bold text-black">
                        {message.subject ||
                          message.projectType ||
                          message.collaborationType ||
                          "No subject"}
                        {" · "}
                        {formatDate(message.createdAt)}
                      </p>

                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">

                    <button
                      type="button"
                      onClick={() => handleView(message)}
                      className="flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white hover:text-black"
                    >
                      <Eye size={17} />
                      View
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(message)}
                      className="rounded-lg border border-black bg-black p-2.5 text-white transition hover:bg-white hover:text-black"
                      title="Delete message"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>
                </div>
              ))}

            </div>
          )}

        </section>

        {selectedMessage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedMessage(null)}
          >

            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-black/20 bg-[#01A0E9] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="flex items-center justify-between border-b border-black/20 p-6">

                <div>
                  <p className="text-xs font-bold uppercase tracking-[2px] text-black/70">
                    Message Details
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-black">
                    {selectedMessage.name}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMessage(null)}
                  className="rounded-lg bg-black p-2 text-white transition hover:bg-white hover:text-black"
                >
                  <X size={22} />
                </button>

              </div>

              <div className="space-y-5 p-6">

                <div className="grid gap-4 sm:grid-cols-2">

                  <Detail
                    label="Full Name"
                    value={selectedMessage.name}
                    icon={<User size={17} />}
                  />

                  <Detail
                    label="Email Address"
                    value={selectedMessage.email}
                    icon={<Mail size={17} />}
                  />

                  <Detail
                    label="Phone Number"
                    value={selectedMessage.phone}
                    icon={<Phone size={17} />}
                  />

                  <Detail
                    label="Category"
                    value={activeCategory?.label}
                    icon={<Tag size={17} />}
                  />

                  <Detail
                    label="Date Received"
                    value={formatDate(selectedMessage.createdAt)}
                    icon={<CalendarDays size={17} />}
                  />

                  <Detail
                    label="Status"
                    value={selectedMessage.status || "unread"}
                    icon={<MailOpen size={17} />}
                  />

                </div>

                <div className="rounded-xl border border-black/20 bg-black p-5">

                  <h3 className="mb-4 font-bold text-[#01A0E9]">
                    Inquiry Information
                  </h3>

                  {Object.entries(selectedMessage)
                    .filter(([key]) =>
                      ![
                        "id",
                        "name",
                        "email",
                        "phone",
                        "message",
                        "category",
                        "status",
                        "createdAt"
                      ].includes(key)
                    )
                    .map(([key, value]) => (
                      <div
                        key={key}
                        className="mb-3 flex flex-wrap justify-between gap-2 border-b border-white/10 pb-3 text-sm last:border-0"
                      >
                        <span className="capitalize text-white/60">
                          {key.replace(/([A-Z])/g, " $1")}
                        </span>

                        <span className="text-right font-semibold text-white">
                          {String(value)}
                        </span>
                      </div>
                    ))}

                </div>

                <div className="rounded-xl border border-black/20 bg-black p-5">

                  <h3 className="mb-3 font-bold text-[#01A0E9]">
                    Message
                  </h3>

                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-white">
                    {selectedMessage.message || "No message provided."}
                  </p>

                </div>

                <div className="flex flex-wrap gap-3">

                  {selectedMessage.email && (
                    <a
                      href={`mailto:${selectedMessage.email}`}
                      className="rounded-lg bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-black"
                    >
                      Reply by Email
                    </a>
                  )}

                  {selectedMessage.phone && (
                    <a
                      href={`tel:${selectedMessage.phone}`}
                      className="rounded-lg border border-black px-5 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white"
                    >
                      Call User
                    </a>
                  )}

                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}

function Detail({ label, value, icon }) {
  return (
    <div className="rounded-xl border border-black/20 bg-black p-4">

      <div className="mb-2 flex items-center gap-2 text-[#01A0E9]">
        {icon}

        <span className="text-xs font-bold uppercase tracking-wide">
          {label}
        </span>
      </div>

      <p className="break-words text-sm font-semibold text-white">
        {value || "Not provided"}
      </p>

    </div>
  );
}
