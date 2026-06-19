import React, { useState, useRef } from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { Mail, MapPin, Send, CheckCircle, AlertTriangle } from 'lucide-react';
import { Github, Linkedin } from '../ui/BrandIcons';

// import emailjs from '@emailjs/browser'; // Uncomment when client config keys are loaded

export const Contact = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // To wire EmailJS:
    // 1. Install emailjs: npm install @emailjs/browser
    // 2. Go to EmailJS dashboard, grab Service ID, Template ID, and Public Key.
    // 3. Replace parameters below and uncomment the logic.

    /*
    try {
      await emailjs.sendForm(
        'YOUR_SERVICE_ID', 
        'YOUR_TEMPLATE_ID', 
        formRef.current, 
        'YOUR_PUBLIC_KEY'
      );
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
    */

    // Simulate sending for now
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const infoList = [
    {
      icon: Mail,
      label: "Email Address",
      value: "sanjaybalakrishnan337@gmail.com",
      url: "mailto:sanjaybalakrishnan337@gmail.com"
    },
    {
      icon: Github,
      label: "GitHub Profile",
      value: "github.com/sanjaybalakrishnangit",
      url: "https://github.com/sanjaybalakrishnangit"
    },
    {
      icon: Linkedin,
      label: "LinkedIn Connection",
      value: "linkedin.com/in/sanjay-b-285879336",
      url: "https://www.linkedin.com/in/sanjay-b-285879336"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Chennai, India",
      url: null
    }
  ];


  return (
    <section id="contact" className="py-20 border-t border-border bg-black/50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="13"
          title="Contact Me"
          subtitle="Get in touch to discuss internships, full-time opportunities, or software collaboration."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Info Sidebar Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <ScrollReveal direction="left" className="flex flex-col gap-6">
              {infoList.map((info) => {
                const Icon = info.icon;
                const isLink = info.url !== null;
                return (
                  <GlowCard key={info.label} className="border border-border/80 bg-surface-2/10 p-5 flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-accent/10 text-accent shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-text-secondary/50 uppercase tracking-widest">{info.label}</span>
                      {isLink ? (
                        <a
                          href={info.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-sm font-bold text-white mt-1 hover:text-accent transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm font-bold text-white mt-1">{info.value}</p>
                      )}
                    </div>
                  </GlowCard>
                );
              })}
            </ScrollReveal>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="right">
              <GlowCard className="border border-border bg-surface-2/5 p-6 md:p-8">
                <h3 className="text-base font-bold text-white mb-2">
                  Contact Form
                </h3>

                <p className="text-sm text-text-secondary mb-6">
                  Coming Soon. For now, please contact me via Email or LinkedIn.
                </p>

                <form className="flex flex-col gap-5 opacity-60 pointer-events-none">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-[10px] font-mono text-text-secondary uppercase tracking-wider">Your Name</label>
                      <input
                        required
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter Your Name"
                        className="bg-surface-2 border border-border rounded-lg px-4 py-3 text-sm text-white placeholder-text-secondary/40 outline-none focus:border-accent/60 transition-all font-sans"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-[10px] font-mono text-text-secondary uppercase tracking-wider">Email Address</label>
                      <input
                        required
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter Your Email"
                        className="bg-surface-2 border border-border rounded-lg px-4 py-3 text-sm text-white placeholder-text-secondary/40 outline-none focus:border-accent/60 transition-all font-sans"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-[10px] font-mono text-text-secondary uppercase tracking-wider">Message</label>
                    <textarea
                      required
                      name="message"
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message details..."
                      className="bg-surface-2 border border-border rounded-lg px-4 py-3 text-sm text-white placeholder-text-secondary/40 outline-none focus:border-accent/60 transition-all font-sans resize-none"
                    />
                  </div>

                  {/* Submission Alert logs */}
                  {status === 'success' && (
                    <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-medium">
                      <CheckCircle className="w-4.5 h-4.5 shrink-0" />
                      <span>Thank you! Your message has been sent successfully.</span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-xs font-medium">
                      <AlertTriangle className="w-4.5 h-4.5 shrink-0" />
                      <span>An error occurred while sending. Please try again.</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="flex items-center justify-center gap-2 py-3 px-6 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-dark disabled:opacity-50 transition-all shadow-glow hover:shadow-glow-lg cursor-pointer mt-2"
                  >
                    {status === 'sending' ? (
                      <span>Sending message...</span>
                    ) : (
                      <>
                        <span>🚧</span>
                        <span>Coming Soon</span>
                      </>
                    )}
                  </button>

                </form>
              </GlowCard>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};
export default Contact;
