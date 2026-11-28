
import { useState } from "react";
import { push, ref } from "firebase/database";
import { db } from "../firebase";
import { contactCategories, commonFields } from "../data/contactCategories";
import Swal from "sweetalert2";

import {
  Send,
  BriefcaseBusiness,
  MessageCircle,
  Users,
  MoreHorizontal,
  LoaderCircle
} from "lucide-react";

import Navbar from "../Components/Navbar";

const icons = {
  work: BriefcaseBusiness,
  general: MessageCircle,
  collaboration: Users,
  other: MoreHorizontal
};

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: ""
};

export default function Contact() {
  const [activeTab, setActiveTab] = useState("work");
  const [form, setForm] = useState(initialForm);
  const [extra, setExtra] = useState({});
  const [loading, setLoading] = useState(false);

  const activeCategory = contactCategories.find(
    (item) => item.id === activeTab
  );

  const handleTabChange = (id) => {
    setActiveTab(id);
    setForm(initialForm);
    setExtra({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (["name", "email", "phone", "message"].includes(name)) {
      setForm((prev) => ({ ...prev, [name]: value }));
    } else {
      setExtra((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const messageData = {
        ...form,
        ...extra,
        category: activeTab,
        status: "unread",
        createdAt: Date.now()
      };

      await push(ref(db, `contacts/${activeTab}`), messageData);

      setForm(initialForm);
      setExtra({});

      await Swal.fire({
        title: "Message Sent!",
        text: "Your message has been sent successfully.",
        icon: "success",      
        confirmButtonText: "OK",
        // confirmButtonColor: "#ffffff",
        // iconColor: "#000000",
        // background: "#000000",
        // color: "#ffffff",
        allowOutsideClick: true,
        allowEscapeKey: true,
        showConfirmButton: true,
        buttonsStyling: true
      });

    } catch (err) {
      console.error("Contact submission error:", err);

      await Swal.fire({
        title: "Message Failed!",
        text: "An error occurred while sending your message. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
        // confirmButtonColor: "#000000",
        // background: "#01A0E9",
        // color: "#ffffff",
        allowOutsideClick: true,
        allowEscapeKey: true,
        showConfirmButton: true,
        buttonsStyling: true
      });

    } finally {
      setLoading(false);
    }
  };

  const renderField = (field) => {
    const value = ["name", "email", "phone", "message"].includes(field.name)
      ? form[field.name]
      : extra[field.name] || "";

    const commonClass =
      "w-full rounded-xl border border-white bg-black px-4 py-3.5 text-white outline-none transition placeholder:text-white focus:border-cyan-400";

    return (
      <div
        key={field.name}
        className={field.type === "textarea" ? "md:col-span-2" : ""}
      >
        <label className="mb-2 block text-sm font-medium text-white">
          {field.label}{" "}
          {field.required && <span className="text-black">*</span>}
        </label>

        {field.type === "select" ? (
          <select
            name={field.name}
            value={value}
            onChange={handleChange}
            required={field.required}
            className={commonClass}
          >
            <option value="">Select {field.label}</option>

            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : field.type === "textarea" ? (
          <textarea
            name={field.name}
            value={value}
            onChange={handleChange}
            required={field.required}
            rows="5"
            placeholder="Write your message here..."
            className={`${commonClass} resize-y`}
          />
        ) : (
          <input
            type={field.type}
            name={field.name}
            value={value}
            onChange={handleChange}
            required={field.required}
            placeholder={`Enter your ${field.label.toLowerCase()}`}
            className={commonClass}
          />
        )}
      </div>
    );
  };

  const Icon = icons[activeTab];

  return (
    <>
      <Navbar />

      <br />
      <br />

      <main className="min-h-screen bg-black px-4 py-20 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">

          <div className="mb-14 text-center">
            <span className="mb-4 inline-block rounded-full bg-[#01A0E9] px-4 py-2 text-sm font-bold uppercase tracking-[3px] text-black">
              Contact
            </span>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Let's Start a{" "}
              <span className="text-cyan-400">Conversation.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-white">
              Choose the reason for your message and fill out the form.
              I'll review your inquiry and get back to you.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">

            <aside className="h-fit rounded-2xl bg-[#01A0E9] p-4">
              <h2 className="mb-4 px-3 text-sm font-bold uppercase tracking-[2px] text-black">
                Select a category
              </h2>

              <div className="space-y-2">
                {contactCategories.map((category) => {
                  const TabIcon = icons[category.id];
                  const active = activeTab === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleTabChange(category.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-4 text-left transition ${
                        active
                          ? "bg-black text-white"
                          : "text-black hover:bg-white"
                      }`}
                    >
                      <TabIcon size={20} />
                      <span className="font-semibold">
                        {category.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            <section className="rounded-2xl bg-[#01A0E9] p-5 sm:p-8">

              <div className="mb-8 flex items-start gap-4">
                <div className="rounded-xl bg-white p-3 text-black">
                  <Icon size={27} />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-black">
                    {activeCategory.title}
                  </h2>

                  <p className="mt-2 text-sm font-bold text-black">
                    {activeCategory.description}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid gap-5 md:grid-cols-2">
                  {commonFields.slice(0, 3).map(renderField)}

                  {activeCategory.fields.map(renderField)}

                  {commonFields.slice(3).map(renderField)}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-black px-6 py-4 font-bold text-white transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {loading ? (
                    <>
                      <LoaderCircle className="animate-spin" size={19} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
