import React, { useState } from 'react';
import { ArrowUpRight, Mail, Phone, MapPin, Send, CheckCircle2, FileText } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Sanitize inputs to prevent CRLF / email header injection in mailto handler
      const sanitizedName = formData.name.replace(/[\r\n]/g, ' ').trim() || 'Website Visitor';
      const sanitizedEmail = formData.email.replace(/[\r\n]/g, '').trim();
      const sanitizedMessage = formData.message.trim();

      const subject = encodeURIComponent(`Project Inquiry from ${sanitizedName}`);
      const body = encodeURIComponent(`${sanitizedMessage}\n\n---\nSender: ${sanitizedName}\nEmail: ${sanitizedEmail}`);

      window.location.href = `mailto:firasbenyacoub@gmail.com?subject=${subject}&body=${body}`;
    }, 1000);
  };

  return (
    <section 
      id="contact" 
      data-sc-act="flow"
      className="py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
        
        {/* Left Column: Heading & Direct Channels */}
        <div className="md:col-span-5 flex flex-col justify-between space-y-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#66635c] dark:text-[#959086] block mb-2">
              Get in Touch
            </span>
            <h2 className="text-5xl sm:text-6xl font-black tracking-tight uppercase text-[#111111] dark:text-[#f0ede6] leading-none">
              Let's <br />talk.
            </h2>
            <p className="mt-4 text-base text-[#555] dark:text-[#aaa] leading-relaxed">
              Have an opening for a final-year PFE capstone internship, a high-stakes full-stack project, or an applied AI architecture challenge? Let's connect.
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-black/10 dark:border-white/10 font-mono text-xs">
            <a 
              href="mailto:firasbenyacoub@gmail.com" 
              className="flex items-center gap-3 p-3.5 min-h-[48px] rounded-xl bg-[#ece8df] dark:bg-[#15161c] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black active:scale-[0.98] transition-all"
            >
              <Mail size={16} />
              <span className="font-bold">firasbenyacoub@gmail.com</span>
              <ArrowUpRight size={14} className="ml-auto" />
            </a>

            <a 
              href="tel:+21699995260" 
              className="flex items-center gap-3 p-3.5 min-h-[48px] rounded-xl bg-[#ece8df] dark:bg-[#15161c] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black active:scale-[0.98] transition-all"
            >
              <Phone size={16} />
              <span className="font-bold">+216 99 995 260</span>
              <ArrowUpRight size={14} className="ml-auto" />
            </a>

            <a 
              href="/Firas_Ben_Yacoub_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 min-h-[48px] rounded-xl bg-[#ece8df] dark:bg-[#15161c] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black active:scale-[0.98] transition-all"
            >
              <FileText size={16} />
              <span className="font-bold">Curriculum Vitae (PDF)</span>
              <ArrowUpRight size={14} className="ml-auto" />
            </a>

            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#ece8df] dark:bg-[#15161c] text-[#666] dark:text-[#aaa]">
              <MapPin size={16} />
              <span>Djerba 4156, Medenine, Tunisia &middot; Open to Relocation</span>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Brutalist Form */}
        <div className="md:col-span-7 p-8 md:p-10 rounded-3xl bg-[#ece8df] dark:bg-[#15161c] border border-black/5 dark:border-white/5">
          {submitted ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle2 size={48} className="mx-auto text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-2xl font-bold">Message Initiated</h3>
              <p className="text-sm font-mono text-[#666] dark:text-[#aaa] max-w-sm mx-auto">
                Opening your email client to send your message directly to firasbenyacoub@gmail.com.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="font-mono text-xs font-bold uppercase tracking-wider block">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  placeholder="What should I call you?"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/70 dark:bg-black/30 border border-black/10 dark:border-white/10 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs font-bold uppercase tracking-wider block">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  maxLength={150}
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/70 dark:bg-black/30 border border-black/10 dark:border-white/10 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs font-bold uppercase tracking-wider block">
                  Project or Opportunity Details
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={2000}
                  placeholder="Tell me about the role, technical challenge, or timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/70 dark:bg-black/30 border border-black/10 dark:border-white/10 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111] py-4 rounded-xl font-bold font-mono text-xs uppercase tracking-wider hover:opacity-90 transition-opacity shadow-lg"
              >
                <span>Send Dispatch</span>
                <Send size={15} />
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
