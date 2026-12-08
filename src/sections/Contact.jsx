import React, { useState } from 'react';
import { Mail, MessageCircle, Send, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, LinkedinIcon } from '../components/SocialIcons';
import { siteConfig } from '../config/siteConfig';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errors.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim()) errors.subject = 'Please provide a project subject';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please provide message details (at least 10 characters)';
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formStatus === 'loading') return;

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFormStatus('loading');
    setErrorMessage('');

    // Check if an external endpoint or custom form handler is configured in environment
    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          setFormStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          setFormStatus('error');
          setErrorMessage('Unable to submit inquiry to server. Please try reaching via WhatsApp or direct Email below.');
        }
      } catch (err) {
        setFormStatus('error');
        setErrorMessage('Network error occurred during submission. Direct WhatsApp or Email is available below.');
      }
    } else {
      // Clean fallback: Automatically create pre-filled mailto dispatch so no inquiries are lost
      setTimeout(() => {
        const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )}`;
        window.location.href = mailtoUrl;
        setFormStatus('success');
      }, 600);
    }
  };

  // Construct working WhatsApp Link
  const whatsappUrl = siteConfig.contact.whatsappNumber
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`
    : null;

  const mailtoLink = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent('Video Editing Inquiry')}`;

  return (
    <section id="contact" className="py-24 bg-[#0B0B12] relative border-t border-[#29243A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#29243A] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-medium">Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight">
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">Unforgettable</span>
          </h2>
          <p className="text-[#A1A1AA] text-base mt-2 max-w-2xl">
            Have a project in mind, need a retainer editor for your personal brand, or want a high-converting reel? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Direct Chat Card */}
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-2xl bg-[#111827] border border-[#29243A] hover:border-[#8B5CF6] transition-all duration-300 flex items-center justify-between group block hover:shadow-lg hover:shadow-[#8B5CF6]/10"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#F8FAFC] group-hover:text-[#8B5CF6] transition-colors">Chat on WhatsApp</h4>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">Instant response for urgent projects</p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-[#38BDF8] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            )}

            {/* Email Direct Card */}
            <a
              href={mailtoLink}
              className="p-6 rounded-2xl bg-[#111827] border border-[#29243A] hover:border-[#8B5CF6] transition-all duration-300 flex items-center justify-between group block hover:shadow-lg hover:shadow-[#8B5CF6]/10"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#8B5CF6] group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6 text-[#38BDF8]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F8FAFC] group-hover:text-[#8B5CF6] transition-colors">Direct Email</h4>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">{siteConfig.contact.email}</p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-[#38BDF8] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>

            {/* Social Channels (Only shown when configured) */}
            <div className="p-6 rounded-2xl bg-[#111827] border border-[#29243A] space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#A1A1AA]">
                Connected Social Platforms
              </h4>

              <div className="flex flex-wrap items-center gap-3">
                {siteConfig.contact.instagramUrl && (
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs font-medium text-gray-300 hover:text-[#38BDF8] hover:border-[#8B5CF6]/50 transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#8B5CF6]" />
                    <span>Instagram</span>
                  </a>
                )}

                {siteConfig.contact.youtubeUrl && (
                  <a
                    href={siteConfig.contact.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs font-medium text-gray-300 hover:text-[#38BDF8] hover:border-[#8B5CF6]/50 transition-colors"
                  >
                    <YoutubeIcon className="w-4 h-4 text-[#8B5CF6]" />
                    <span>YouTube</span>
                  </a>
                )}

                {siteConfig.contact.linkedinUrl && (
                  <a
                    href={siteConfig.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs font-medium text-gray-300 hover:text-[#38BDF8] hover:border-[#8B5CF6]/50 transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4 text-[#8B5CF6]" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#111827] border border-[#29243A]">
              
              {formStatus === 'success' ? (
                <div className="py-12 text-center flex flex-col items-center justify-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6] flex items-center justify-center text-[#8B5CF6]">
                    <CheckCircle2 className="w-8 h-8 text-[#38BDF8]" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-[#F8FAFC]">Inquiry Dispatched!</h3>
                  <p className="text-sm text-[#A1A1AA] max-w-md">
                    Thank you for reaching out. I usually review proposals and reply within 12-24 business hours.
                  </p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#0B0B12] border border-[#29243A] text-xs font-semibold text-[#F8FAFC] hover:border-[#8B5CF6] hover:text-[#38BDF8] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  
                  {formStatus === 'error' && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-xs">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        className={`w-full px-4 py-3 rounded-xl bg-[#0B0B12] border ${
                          fieldErrors.name ? 'border-red-500' : 'border-[#29243A]'
                        } text-[#F8FAFC] placeholder-gray-600 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-colors text-sm`}
                      />
                      {fieldErrors.name && (
                        <p className="mt-1.5 text-[11px] text-red-400 font-mono">{fieldErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#0B0B12] border ${
                          fieldErrors.email ? 'border-red-500' : 'border-[#29243A]'
                        } text-[#F8FAFC] placeholder-gray-600 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-colors text-sm`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-[11px] text-red-400 font-mono">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                      Project Type / Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. 10x Instagram Reels Retainer / Cinematic Commercial"
                      className={`w-full px-4 py-3 rounded-xl bg-[#0B0B12] border ${
                        fieldErrors.subject ? 'border-red-500' : 'border-[#29243A]'
                      } text-[#F8FAFC] placeholder-gray-600 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-colors text-sm`}
                    />
                    {fieldErrors.subject && (
                      <p className="mt-1.5 text-[11px] text-red-400 font-mono">{fieldErrors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                      Project Brief & Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your footage, deadline, target channels, and vision..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#0B0B12] border ${
                        fieldErrors.message ? 'border-red-500' : 'border-[#29243A]'
                      } text-[#F8FAFC] placeholder-gray-600 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-colors text-sm resize-none`}
                    />
                    {fieldErrors.message && (
                      <p className="mt-1.5 text-[11px] text-red-400 font-mono">{fieldErrors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'loading'}
                    className="w-full py-4 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#8B5CF6]/30 disabled:opacity-50 cursor-pointer"
                  >
                    {formStatus === 'loading' ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4 text-[#38BDF8]" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-[#A1A1AA] mt-2">
                    Direct inquiries trigger mail client dispatch. No spam, guaranteed.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
