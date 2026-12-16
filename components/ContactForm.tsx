'use client';

import { useState } from 'react';
import { Check, Download, Loader2, Send } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Clue correction');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [canDownloadFallback, setCanDownloadFallback] = useState(false);

  const downloadDraftJson = () => {
    const draft = {
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(draft, null, 2) + '\n'], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `7littleword-note-${draft.submittedAt.slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      setCanDownloadFallback(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      setCanDownloadFallback(false);
      return;
    }
    if (message.trim().length < 5) {
      setError('Please enter at least 5 characters for your message.');
      setCanDownloadFallback(false);
      return;
    }

    setError(null);
    setCanDownloadFallback(false);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not save your note right now.');
        setCanDownloadFallback(res.status >= 500);
        return;
      }
      setSubmitted(true);
    } catch {
      setError(
        'Could not reach the local server to save your note. You can download a JSON copy below.'
      );
      setCanDownloadFallback(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#E6F4EC] border border-[#BBDAC8] rounded-2xl p-6 sm:p-8 sheet-shadow">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#103F2E] text-[#F4C44E] mb-4">
          <Check className="w-5 h-5" aria-hidden="true" />
        </div>
        <h2 className="font-editorial text-[24px] font-semibold text-[#14201A]">
          Saved to submissions.json
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-[#324039] max-w-[55ch]">
          Thanks, {name}. Your note regarding &ldquo;{topic}&rdquo; has been saved to{' '}
          <span className="font-mono text-[13px] bg-white/80 px-1.5 py-0.5 rounded border border-[#CFE4D8]">
            data/submissions.json
          </span>{' '}
          for review.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage('');
            }}
            className="px-4 py-2 rounded-xl border border-[#103F2E] bg-white text-[#103F2E] text-[14px] font-semibold hover:bg-[#F6F5F0] transition-colors cursor-pointer"
          >
            Send another note
          </button>
          <button
            type="button"
            onClick={downloadDraftJson}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#BBDAC8] text-[#17231D] text-[14px] font-medium hover:bg-white transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download copy
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl p-6 sm:p-8 space-y-5 sheet-shadow"
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[13px] font-semibold text-[#14201A] mb-1.5"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#D4D1C4] text-[15px] text-[#14201A] focus:border-[#103F2E] outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-[13px] font-semibold text-[#14201A] mb-1.5"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            maxLength={180}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#D4D1C4] text-[15px] text-[#14201A] focus:border-[#103F2E] outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-[13px] font-semibold text-[#14201A] mb-1.5"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#D4D1C4] text-[15px] text-[#14201A] focus:border-[#103F2E] outline-none cursor-pointer"
        >
          <option>Clue correction</option>
          <option>Missing definition</option>
          <option>Editorial feedback</option>
          <option>General inquiry</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[13px] font-semibold text-[#14201A] mb-1.5"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Include the clue wording, date (if applicable), and suggested correction."
          className="w-full p-3.5 rounded-xl bg-white border border-[#D4D1C4] text-[15px] text-[#14201A] focus:border-[#103F2E] outline-none resize-y"
        />
      </div>

      {error && (
        <div
          className="p-3.5 rounded-xl bg-[#FEF3E8] border border-[#F3C8A4] text-[13px] text-[#8C3712] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          role="alert"
        >
          <span>{error}</span>
          {canDownloadFallback && (
            <button
              type="button"
              onClick={downloadDraftJson}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E6B287] font-semibold text-[#8C3712] hover:bg-[#FFF9F3] cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download JSON
            </button>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#103F2E] text-white text-[14px] font-semibold hover:bg-[#176B4D] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Saving…
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              Save feedback
            </>
          )}
        </button>

        <button
          type="button"
          onClick={downloadDraftJson}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#56635B] hover:text-[#103F2E] cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Download JSON copy
        </button>
      </div>
    </form>
  );
}
