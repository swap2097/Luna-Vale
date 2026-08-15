"use client";

import { FormEvent, useState } from "react";

const projectTypes = [
    "Brand collaboration",
    "Campaign",
    "Photography / Editorial",
    "Booking",
    "Press / Media",
    "Other",
    ];

    export default function ContactForm() {
    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState<{
        type: "success" | "error" | null;
        message: string;
    }>({
        type: null,
        message: "",
    });

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setIsSending(true);

        setStatus({
        type: null,
        message: "",
        });

        const form = event.currentTarget;
        const formData = new FormData(form);

        const data = {
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        project: String(formData.get("project") || ""),
        budget: String(formData.get("budget") || ""),
        message: String(formData.get("message") || ""),
        };

        try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
            result.message || "Something went wrong."
            );
        }

        setStatus({
            type: "success",
            message:
            "Your inquiry has been sent. I'll get back to you soon.",
        });

        form.reset();
        } catch (error) {
        console.error(error);

        setStatus({
            type: "error",
            message:
            error instanceof Error
                ? error.message
                : "Unable to send your inquiry. Please try again.",
        });
        } finally {
        setIsSending(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-10">
        {/* NAME */}
        <div>
            <label
            htmlFor="name"
            className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-white/35"
            >
            Your name
            </label>

            <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none placeholder:text-white/20 transition focus:border-white/60"
            />
        </div>

        {/* EMAIL */}
        <div>
            <label
            htmlFor="email"
            className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-white/35"
            >
            Email address
            </label>

            <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="hello@example.com"
            className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none placeholder:text-white/20 transition focus:border-white/60"
            />
        </div>

        {/* PROJECT */}
        <div>
            <label
            htmlFor="project"
            className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-white/35"
            >
            Project type
            </label>

            <select
            id="project"
            name="project"
            defaultValue=""
            required
            className="w-full border-b border-white/15 bg-[#0a0909] px-0 py-4 text-sm text-white outline-none transition focus:border-white/60"
            >
            <option value="" disabled>
                Select one
            </option>

            {projectTypes.map((type) => (
                <option key={type} value={type}>
                {type}
                </option>
            ))}
            </select>
        </div>

        {/* BUDGET */}
        <div>
            <label
            htmlFor="budget"
            className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-white/35"
            >
            Estimated budget
            </label>

            <select
            id="budget"
            name="budget"
            defaultValue=""
            className="w-full border-b border-white/15 bg-[#0a0909] px-0 py-4 text-sm text-white outline-none transition focus:border-white/60"
            >
            <option value="">
                Select a range
            </option>

            <option value="Under $1,000">
                Under $1,000
            </option>

            <option value="$1,000 - $2,500">
                $1,000 – $2,500
            </option>

            <option value="$2,500 - $5,000">
                $2,500 – $5,000
            </option>

            <option value="$5,000+">
                $5,000+
            </option>
            </select>
        </div>

        {/* MESSAGE */}
        <div>
            <label
            htmlFor="message"
            className="mb-3 block text-[9px] uppercase tracking-[0.3em] text-white/35"
            >
            Tell me about your project
            </label>

            <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="A little about the project, timeline and what you have in mind..."
            className="w-full resize-none border-b border-white/15 bg-transparent px-0 py-4 text-sm leading-7 text-white outline-none placeholder:text-white/20 transition focus:border-white/60"
            />
        </div>

        {/* STATUS */}
        {status.type && (
            <div
            role="status"
            aria-live="polite"
            className={`border px-5 py-4 text-xs leading-6 ${
                status.type === "success"
                ? "border-white/20 bg-white/5 text-white/70"
                : "border-red-400/20 bg-red-400/5 text-red-200"
            }`}
            >
            {status.message}
            </div>
        )}

        {/* SUBMIT */}
        <button
            type="submit"
            disabled={isSending}
            className="group flex w-full items-center justify-between bg-[#f5f0e9] px-7 py-5 text-[10px] uppercase tracking-[0.3em] text-black transition duration-500 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
        >
            <span>
            {isSending ? "Sending..." : "Send inquiry"}
            </span>

            <span className="text-base transition-transform duration-500 group-hover:translate-x-2">
            {isSending ? "..." : "→"}
            </span>
        </button>

        <p className="text-[8px] leading-5 text-white/25">
            By submitting this form, you agree to be contacted regarding
            your inquiry.
        </p>
        </form>
    );
}