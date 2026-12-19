import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

function ContactForm() {
  const [sending, setSending] = useState(false);
  async function sendEmail(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const params = Object.fromEntries(new FormData(form));
    if (!params.from_name.trim() || params.message.trim().length < 10) {
      toast.warning(
        "Enter your name and at least 10 characters in the message.",
      );
      return;
    }
    const {
      VITE_EMAILJS_SERVICE_ID: service,
      VITE_EMAILJS_TEMPLATE_ID: template,
      VITE_EMAILJS_PUBLIC_KEY: publicKey,
    } = import.meta.env;
    if (!service || !template || !publicKey) {
      toast.error("The form is offline. Please use the email link instead.");
      return;
    }
    setSending(true);
    try {
      // Keep the draft until EmailJS confirms delivery to its service.
      await emailjs.send(service, template, params, { publicKey });
      form.reset();
      toast.success("Message sent!");
    } catch {
      toast.error("Sending failed. Try again or use the email link.");
    } finally {
      setSending(false);
    }
  }
  return (
    <form onSubmit={sendEmail} className="portfolio-card">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="from_name" className="text-sm font-medium">
            Name
          </label>
          <input
            readOnly={sending}
            id="from_name"
            name="from_name"
            className="mt-1 w-full px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your name"
            required
          />
        </div>
        <div>
          <label htmlFor="reply_to" className="text-sm font-medium">
            Email
          </label>
          <input
            readOnly={sending}
            type="email"
            id="reply_to"
            name="reply_to"
            className="mt-1 w-full px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="you@company.com"
            required
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          readOnly={sending}
          minLength={10}
          id="message"
          name="message"
          rows={5}
          className="mt-1 w-full px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Tell me about your project..."
          required
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl  bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:shadow-lg transition"
      >
        {sending ? "Sending…" : "Send Message"}{" "}
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
export default ContactForm;
