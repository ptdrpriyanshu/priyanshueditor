/**
 * Central configuration file for personal details, branding, and theme.
 * Edit this file to customize your portfolio without touching component code.
 */

export const siteConfig = {
  // Personal & Brand Identity
  fullName: "Priyanshu Patidar",
  brandName: "PRIYANSHU PATIDAR",
  brandTagline: "Video Editor & Cinematographer",
  professionalTitle: "VIDEO EDITOR & CINEMATOGRAPHER",
  
  // Hero Section
  greeting: "HELLO, I'M",
  heroIntroduction: "Transforming ideas into engaging visual stories through cinematic editing, creative storytelling, and professional video production.",
  
  // Profile Photo (Place your photo at public/images/profile.jpg)
  profilePhoto: "/images/profile.jpg",
  profileFallback: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
  
  // About Section
  aboutBio: "I am a dedicated video editor and digital storyteller passionate about pacing, cinematic aesthetics, and rhythm. With a keen eye for detail, color grading, and dynamic sound design, I help creators, brands, and agencies captivate audiences and elevate their digital presence.",
  workflowSteps: [
    { number: "01", title: "Concept & Vision", description: "Analyzing footage, understanding your storytelling objectives, and outlining pacing." },
    { number: "02", title: "Rough Cut & Pacing", description: "Structuring the narrative, eliminating filler, and building emotional rhythm." },
    { number: "03", title: "Sound & Motion", description: "Layering SFX, custom transitions, kinetic typography, and immersive audio design." },
    { number: "04", title: "Color & Final Polish", description: "Color correction, custom cinematic LUTs, mastering audio, and exporting in 4K." }
  ],
  
  // Skills
  skills: [
    { name: "Video Editing", description: "Narrative pacing, multi-cam sync, seamless cutaways, rhythm matching", level: "Expert" },
    { name: "Cinematic Storytelling", description: "Emotional narrative arcs, tension building, visual metaphor", level: "Advanced" },
    { name: "Color Grading", description: "Log correction, tonal matching, film emulation, teal & orange palettes", level: "Advanced" },
    { name: "Sound Design", description: "Atmospheric layering, foley, whooshes, impacts, dialogue cleanup", level: "Expert" },
    { name: "Motion Graphics", description: "Kinetic typography, tracking, callouts, HUDs, lower thirds", level: "Advanced" },
    { name: "Social Media Content", description: "Retention hooks, vertical 9:16 optimization, trending caption styles", level: "Expert" }
  ],

  // Services
  services: [
    {
      id: "reels",
      title: "Instagram Reels & TikTok Editing",
      icon: "Smartphone",
      description: "High-retention 9:16 vertical edits with magnetic hooks, kinetic captions, sound effects, and fast-paced visual storytelling designed for viral reach.",
      ctaText: "Order Reels Package"
    },
    {
      id: "cinematic",
      title: "Cinematic Video Editing",
      icon: "Film",
      description: "Crafted cinematic videos featuring rich narrative flow, documentary-grade pacing, cinematic transitions, and Hollywood-inspired color grading.",
      ctaText: "Start Cinematic Project"
    },
    {
      id: "business",
      title: "Business Promotional Videos",
      icon: "Briefcase",
      description: "Compelling brand commercials, product promos, and investor pitches engineered to communicate authority and convert viewers into loyal clients.",
      ctaText: "Promote Your Business"
    },
    {
      id: "events",
      title: "Event Video Editing",
      icon: "Calendar",
      description: "High-energy aftermovies, corporate summit highlights, and weddings captured with celebratory pacing and emotion.",
      ctaText: "Capture Your Event"
    },
    {
      id: "social-media",
      title: "Social Media Content Creation",
      icon: "Sparkles",
      description: "Comprehensive end-to-end video packages including YouTube long-form, podcasts, teasers, and multi-platform micro-content.",
      ctaText: "Scale Your Content"
    }
  ],

  // Testimonials (Configurable placeholders; set hasRealTestimonials to true when ready)
  hasRealTestimonials: false,
  testimonials: [
    {
      id: 1,
      quote: "Working with this editor elevated our YouTube retention by over 45%. The rhythm, sound design, and color grading were top-tier.",
      clientName: "Alex Rivera",
      role: "Content Creator (500k+ Subs)",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 2,
      quote: "Turnaround time was incredible without sacrificing visual polish. Transformed our corporate raw footage into a slick tech commercial.",
      clientName: "Sophia Zhang",
      role: "Brand Director, TechFlow",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80"
    }
  ],

  // Insights / Blog Articles (Configurable; empty state fallback supported)
  hasBlogPosts: true,
  blogPosts: [
    {
      id: "bp-1",
      title: "The Anatomy of a 3-Second Retention Hook in Short-Form Video",
      summary: "How sound design, pacing, and visual pattern interrupts stop the scroll and double view durations.",
      date: "Oct 2026",
      readTime: "4 min read",
      category: "Retention Strategy",
      url: "#contact", // Configurable link
      thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "bp-2",
      title: "Color Grading in DaVinci Resolve: Achieving the Modern Cinematic Teal & Dark Tone",
      summary: "Step-by-step breakdown of color curves, split toning, and skin tone preservation in harsh lighting.",
      date: "Oct 2026",
      readTime: "6 min read",
      category: "Color Grading",
      url: "#contact",
      thumbnail: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "bp-3",
      title: "Sound Design Secrets: Why 70% of Video Impact Happens in the Ears",
      summary: "Exploring layering of sub-bass risers, whoosh hits, and spatial ambiences that give edits physical weight.",
      date: "Sep 2026",
      readTime: "5 min read",
      category: "Sound Design",
      url: "#contact",
      thumbnail: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80"
    }
  ],

  // Contact Information & Links
  contact: {
    email: "priyanshu.editor@example.com",
    whatsappNumber: "918815507807", // International format without '+' or special chars
    whatsappMessage: "Hi Priyanshu, I saw your video editing portfolio and would like to discuss a project!",
    instagramUrl: "https://www.instagram.com/ptdr_priyanshu",
    youtubeUrl: "https://youtube.com",
    linkedinUrl: "", // Leave blank if not configured
    twitterUrl: "",
    location: "Mumbai, India / Remote Worldwide"
  },

  // Central Theme Colors
  theme: {
    background: "#0B0B12",
    secondary: "#111827",
    primary: "#8B5CF6",
    primaryHover: "#7C3AED",
    ice: "#38BDF8",
    textMain: "#F8FAFC",
    textSecondary: "#A1A1AA",
    cardBackground: "#111827",
    borderColor: "#29243A"
  }
};
