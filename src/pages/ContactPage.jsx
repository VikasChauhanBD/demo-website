import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import axios from "axios";

const EASE = [0.16, 1, 0.3, 1];

const VIEW = { once: true, amount: 0.15 };

const lineV = {
  hidden: { y: "108%" },
  show: (i) => ({
    y: "0%",
    transition: { duration: 1.1, ease: EASE, delay: i * 0.09 },
  }),
};

const MaskLines = ({
  lines,
  className = "",
  lineClass = "",
  onLoad = false,
  delay = 0,
  as = "h2",
  testid,
}) => {
  const Tag = motion[as];
  const trigger = onLoad
    ? { animate: "show" }
    : { whileInView: "show", viewport: VIEW };
  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      data-testid={testid}
      transition={{ delayChildren: delay }}
    >
      {lines.map((l, i) => (
        <span
          key={i}
          className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
        >
          <motion.span
            className={`block ${lineClass}`}
            variants={lineV}
            custom={i + delay * 10}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

const FadeUp = ({ children, className = "", delay = 0, y = 36, ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={VIEW}
    transition={{ duration: 0.9, ease: EASE, delay }}
    {...rest}
  >
    {children}
  </motion.div>
);

const TONES = {
  dark: "bg-[#05080B] text-white",
  slate: "bg-[#0E1A24] text-white",
  light: "bg-white text-[#05080B]",
};

const Section = ({ tone = "dark", className = "", children, testid }) => (
  <section
    data-testid={testid}
    className={`relative overflow-hidden ${TONES[tone]} ${className}`}
  >
    <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10 lg:py-36">
      {children}
    </div>
  </section>
);

const Eyebrow = ({ n, children, tone }) => (
  <p
    className={`label flex items-center gap-4 ${tone === "light" ? "text-[#05080B]/60" : "text-white/60"}`}
  >
    <span className="text-[#00B4F0]"> {n}</span>
    <span className="h-px w-10 bg-current opacity-40" />
    {children}
  </p>
);

const API = import.meta.env.VITE_ENQUIRIES_API_URL;
const PURPOSES = [
  ["appointment", "Appointment"],
  ["mentorship", "Student / Mentorship"],
  ["speaking", "Speaking invitation"],
  ["collaboration", "Collaboration"],
  ["other", "Something else"],
];
const EMPTY = {
  name: "",
  email: "",
  phone: "",
  purpose: "appointment",
  message: "",
};

const Field = ({ label, children }) => (
  <label className="block border-b border-white/25 py-5 transition-colors duration-300 focus-within:border-[#00B4F0]">
    <span className="label block text-white/60">{label}</span>
    {children}
  </label>
);
const inputCls =
  "mt-3 w-full bg-transparent text-xl text-white outline-none placeholder:text-white/35 sm:text-2xl";

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!API) {
      toast.error("Enquiries are unavailable right now.");
      return;
    }
    setBusy(true);
    try {
      await axios.post(`${API}/api/enquiries`, {
        ...form,
        phone: form.phone || null,
      });
      setDone(true);
      setForm(EMPTY);
      toast.success("Thank you — your message has been received.");
    } catch (err) {
      const d = err?.response?.data?.detail;
      toast.error(
        Array.isArray(d)
          ? `Please check: ${d.map((x) => x?.loc?.slice(-1)[0]).join(", ")}`
          : "Something went wrong. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="contact-page" className="bg-[#05080B]">
      <Section tone="dark" className="pt-16">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow n="05">Contact</Eyebrow>
            <MaskLines
              onLoad
              as="h1"
              className="display mt-10 text-[17vw] lg:text-[8.5vw]"
              lines={[
                "Let's",
                "talk.",
                <span key="t" className="text-[#00B4F0]">
                  Properly.
                </span>,
              ]}
            />
            <FadeUp className="mt-12 space-y-6 text-white/80">
              <p className="max-w-md text-lg">
                Appointments, mentorship, speaking invitations or collaborations
                — every message is read.
              </p>
              <div className="grid gap-5 border-t border-white/15 pt-8 text-[15px] sm:grid-cols-2">
                <p>
                  <span className="label block text-white/60">Email</span>
                  drapurv@gmail.com
                </p>
                <p>
                  <span className="label block text-white/60">Phone</span>
                  +91-88002 22014
                </p>
                <p>
                  <span className="label block text-white/60">Clinic</span>
                  28 Vigyan Vihar, Surajmal Vihar, Adjacent to Yamuna Sports
                  Complex Gate No.2, Delhi – 110092
                </p>
                <p>
                  <span className="label block text-white/60">Hours</span>
                  [Mon–Sat, 00:00–00:00]
                </p>
              </div>
            </FadeUp>
          </div>
          <FadeUp className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            {done ? (
              <div
                data-testid="contact-success"
                className="border border-[#00B4F0] p-10"
              >
                <p className="label text-[#00B4F0]">Received</p>
                <p className="display mt-6 text-5xl">Thank you.</p>
                <p className="mt-4 text-white/75">We'll be in touch shortly.</p>
                <button
                  onClick={() => setDone(false)}
                  data-testid="contact-send-another"
                  className="label mt-8 border-b border-white pb-2"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} data-testid="contact-form">
                <Field label="01 — Your name">
                  <input
                    required
                    minLength={2}
                    value={form.name}
                    onChange={set("name")}
                    className={inputCls}
                    placeholder="Full name"
                    data-testid="contact-name-input"
                  />
                </Field>
                <Field label="02 — Email">
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    className={inputCls}
                    placeholder="you@example.com"
                    data-testid="contact-email-input"
                  />
                </Field>
                <Field label="03 — Phone (optional)">
                  <input
                    value={form.phone}
                    onChange={set("phone")}
                    className={inputCls}
                    placeholder="+91"
                    data-testid="contact-phone-input"
                  />
                </Field>
                <Field label="04 — Purpose">
                  <div className="mt-4 flex flex-wrap gap-2">
                    {PURPOSES.map(([v, l]) => (
                      <button
                        type="button"
                        key={v}
                        onClick={() => setForm((f) => ({ ...f, purpose: v }))}
                        data-testid={`contact-purpose-${v}`}
                        className={`label h-11 border px-3 transition-colors duration-300 ${form.purpose === v ? "border-[#00B4F0] bg-[#00B4F0] text-[#05080B]" : "border-white/25 text-white/80 hover:border-white"}`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label="05 — Message">
                  <textarea
                    required
                    minLength={5}
                    rows={4}
                    value={form.message}
                    onChange={set("message")}
                    className={`${inputCls} resize-none`}
                    placeholder="Tell us a little…"
                    data-testid="contact-message-input"
                  />
                </Field>
                <button
                  type="submit"
                  disabled={busy}
                  data-testid="contact-submit-button"
                  className="group mt-10 flex w-full items-center justify-between bg-[#00B4F0] px-7 py-6 text-[13px] font-semibold uppercase tracking-[0.22em] text-[#05080B] transition-colors duration-300 hover:bg-white disabled:opacity-60"
                >
                  {busy ? "Sending…" : "Send message"}{" "}
                  <span className="transition-transform duration-500 group-hover:translate-x-2">
                    →
                  </span>
                </button>
              </form>
            )}
          </FadeUp>
        </div>
      </Section>
    </div>
  );
}
