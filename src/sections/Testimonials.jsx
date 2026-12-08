import React, { useState, useEffect } from 'react';
import { Quote, Star, PlusCircle, Send, CheckCircle2, AlertCircle, Film, X, ChevronDown, ChevronUp } from 'lucide-react';

export const Testimonials = () => {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const [formData, setFormData] = useState({
    clientName: '',
    role: '',
    projectType: '',
    rating: 5,
    quote: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/reviews');
        if (res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.data)) {
            setReviews(json.data);
          }
        }
      } catch (err) {
        console.error('[Testimonials] Failed to load reviews:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitSuccess('');

    if (!formData.clientName.trim()) {
      setSubmitError('Please enter your name.');
      return;
    }
    if (!formData.quote.trim() || formData.quote.trim().length < 5) {
      setSubmitError('Please write a short review (minimum 5 characters).');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not submit review');
      }

      setReviews((prev) => [data.data, ...prev]);
      setFormData({ clientName: '', role: '', projectType: '', rating: 5, quote: '' });
      setSubmitSuccess('Thank you! Your review is now live.');
      setTimeout(() => {
        setShowForm(false);
        setSubmitSuccess('');
      }, 1500);
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit review right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="testimonial" className="py-24 bg-[#0B0B12] relative border-t border-[#29243A]">
      {/* Ambient glows */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-[#8B5CF6]/8 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#29243A] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-medium">
                Client & Creator Reviews
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight">
              Creator & Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">Feedback</span>
            </h2>
            <p className="text-[#A1A1AA] text-base mt-2">
              Real feedback from creators, business owners, and clients whose reels and films I have edited.
            </p>
          </div>

          <button
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold transition-all shadow-lg shadow-[#8B5CF6]/30 self-start md:self-end cursor-pointer"
          >
            {showForm ? <X className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
            <span>{showForm ? 'Close Review Form' : '+ Add Client Review'}</span>
          </button>
        </div>

        {/* Review Submission Form (Expandable) */}
        {showForm && (
          <div className="mb-12 p-6 sm:p-8 rounded-2xl bg-[#111827] border border-[#8B5CF6]/50 shadow-2xl max-w-3xl mx-auto">
            <h3 className="text-lg font-display font-bold text-[#F8FAFC] mb-1">
              Share Your Feedback
            </h3>
            <p className="text-xs text-[#A1A1AA] mb-5">
              Worked with Priyanshu on a Reel or Video Edit? Drop your review below!
            </p>

            {submitError && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2 text-red-300 text-xs">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {submitSuccess && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-emerald-300 text-xs">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{submitSuccess}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="e.g. Aman Gupta"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Instagram / Role / Business
                  </label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g. Creator (@aman_edits) / Showroom Owner"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Reel / Project Edited For You
                  </label>
                  <input
                    type="text"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    placeholder="e.g. Car Delivery Reel / Wedding Teaser"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Rating
                  </label>
                  <div className="flex items-center gap-2 py-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="focus:outline-none cursor-pointer transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= formData.rating
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-gray-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                  Your Review *
                </label>
                <textarea
                  rows={3}
                  value={formData.quote}
                  onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                  placeholder="Share your experience with the video quality, pacing, and delivery..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6] resize-none"
                  required
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold transition-all shadow-lg shadow-[#8B5CF6]/30 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Submitting...' : 'Post Review'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Reviews Grid */}
        {isLoading ? (
          <div className="py-12 text-center text-xs font-mono text-[#A1A1AA]">
            Loading client reviews...
          </div>
        ) : reviews.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(showAll ? reviews : reviews.slice(0, 3)).map((t) => (
                <div
                  key={t.id}
                  className="p-7 rounded-2xl bg-[#111827] border border-[#29243A] relative flex flex-col justify-between hover:border-[#8B5CF6]/60 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#8B5CF6]/10 hover:-translate-y-1"
                >
                  <div>
                    {/* Stars & Quote Icon */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: t.rating || 5 }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-[#8B5CF6]/40" />
                    </div>

                    {/* Project Edited Tag */}
                    {t.projectType && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0B0B12] border border-[#29243A] text-[10px] font-mono text-[#38BDF8] mb-3">
                        <Film className="w-3 h-3 text-[#8B5CF6]" />
                        <span className="truncate max-w-[220px]">{t.projectType}</span>
                      </div>
                    )}

                    {/* Review Quote */}
                    <p className="text-sm text-gray-200 leading-relaxed mb-6">
                      "{t.quote}"
                    </p>
                  </div>

                  {/* Client Identity */}
                  <div className="flex items-center gap-3 pt-4 border-t border-[#29243A]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#38BDF8] flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0">
                      {t.clientName?.charAt(0).toUpperCase() || 'C'}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-[#F8FAFC] truncate">{t.clientName}</h4>
                      <p className="text-xs text-[#38BDF8] font-mono truncate">{t.role || 'Verified Client'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {reviews.length > 3 && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#111827] border border-[#29243A] hover:border-[#8B5CF6] text-xs font-semibold text-[#F8FAFC] hover:text-[#38BDF8] transition-all shadow-lg cursor-pointer"
                >
                  <span>{showAll ? 'Show Less' : `See More Reviews (${reviews.length - 3} more)`}</span>
                  {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="p-10 rounded-2xl bg-[#111827] border border-[#29243A] text-center max-w-xl mx-auto">
            <p className="text-sm text-[#A1A1AA] mb-4">No reviews yet. Be the first creator to leave feedback!</p>
          </div>
        )}
      </div>
    </section>
  );
};
