"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Phone,
  Clock,
  MapPin,
  Calendar,
  Check,
  X,
  Menu,
  GraduationCap,
  Shield,
  ChevronRight,
  Stethoscope,
  Star,
  Activity,
  Plus,
  Minus,
  Award,
  Heart,
  Bookmark,
  ShieldAlert,
  Search,
  Sun,
  ArrowUpRight
} from "lucide-react";

/* ───────────── STATIC DATA ───────────── */

interface Service {
  index: string;
  name: string;
  category: "Surgical" | "Diagnostic";
  icon: React.ReactNode;
  description: string;
  highlights: string[];
}

const servicesList: Service[] = [
  {
    index: "01",
    name: "Thyroid & Neck Surgeries",
    category: "Surgical",
    icon: <Award className="w-5 h-5 text-teal-400" />,
    description: "Surgical management of thyroid conditions, including goitres, nodules, and head/neck cancer operations.",
    highlights: ["Surgical thyroidectomy", "Aesthetic incision care", "Nerve monitoring integrated"],
  },
  {
    index: "02",
    name: "Sinus Surgeries (FESS)",
    category: "Surgical",
    icon: <Activity className="w-5 h-5 text-teal-400" />,
    description: "Functional Endoscopic Sinus Surgery, a minimally invasive technique to treat chronic sinusitis and nasal polyps.",
    highlights: ["No external incisions", "Rapid post-op recovery", "Endoscopy-guided accuracy"],
  },
  {
    index: "03",
    name: "Septoplasty & Rhinoplasty",
    category: "Surgical",
    icon: <Plus className="w-5 h-5 text-teal-400" />,
    description: "Correction of deviated nasal septum (nasal blockage) and cosmetic reshaping of the nose.",
    highlights: ["Improved nasal breathing", "Aesthetic nasal alignment", "Expert bone/cartilage work"],
  },
  {
    index: "04",
    name: "Tonsillectomy & Adenoidectomy",
    category: "Surgical",
    icon: <Award className="w-5 h-5 text-teal-400" />,
    description: "Surgical removal of tonsils and adenoids in children and adults facing chronic infections or sleep apnea.",
    highlights: ["Relief from sleep apnea", "Fewer throat infections", "Safe pediatric procedures"],
  },
  {
    index: "05",
    name: "Ear Surgeries (Tympanoplasty)",
    category: "Surgical",
    icon: <Stethoscope className="w-5 h-5 text-teal-400" />,
    description: "Microscopic ear operations for eardrum repair (tympanoplasty) and mastoidectomy for ear infections.",
    highlights: ["Eardrum perforation repair", "Control of chronic discharge", "Hearing restoration support"],
  },
  {
    index: "06",
    name: "ENT Cancer Surgeries",
    category: "Surgical",
    icon: <ShieldAlert className="w-5 h-5 text-teal-400" />,
    description: "Advanced surgical interventions for tumors of the throat, neck, larynx, and vocal cords.",
    highlights: ["Comprehensive staging", "Oncological safety focus", "Reconstructive micro-surgery"],
  },
  {
    index: "07",
    name: "Vocal Cord Surgeries",
    category: "Surgical",
    icon: <Bookmark className="w-5 h-5 text-teal-400" />,
    description: "Micro-laryngeal surgeries to treat vocal cord polyps, nodules, and voice-related disorders.",
    highlights: ["Voice preservation", "Micro-laser capability", "Post-op voice therapy plans"],
  },
  {
    index: "08",
    name: "Hearing Tests & Aids",
    category: "Diagnostic",
    icon: <Activity className="w-5 h-5 text-teal-400" />,
    description: "Pure Tone Audiometry (PTA) testing, hearing assessments, and prescription of digital hearing devices.",
    highlights: ["Soundproof testing environment", "Top-tier digital aids", "Custom audiogram fitting"],
  },
  {
    index: "09",
    name: "Vertigo & Balance Rehab",
    category: "Diagnostic",
    icon: <Activity className="w-5 h-5 text-teal-400" />,
    description: "Evaluation of inner ear balance disorders, treatment for BPPV, and personalized vestibular exercises.",
    highlights: ["Epley & Semont maneuvers", "Home rehab strategies", "Diagnostic inner-ear check"],
  },
  {
    index: "10",
    name: "Allergy & Sinus Clinic",
    category: "Diagnostic",
    icon: <Heart className="w-5 h-5 text-teal-400" />,
    description: "Diagnosis and care for chronic sneezing, nasal congestion, rhinitis, and inhalant allergies.",
    highlights: ["Allergen trigger screening", "Advanced nasal sprays", "Long-term immunology advice"],
  },
  {
    index: "11",
    name: "Pediatric ENT Care",
    category: "Diagnostic",
    icon: <Heart className="w-5 h-5 text-teal-400" />,
    description: "Specialized assessment for congenital ear-nose-throat defects and pediatric infections.",
    highlights: ["Child-centric consult room", "Gentle non-invasive scope", "Developmental delay checks"],
  },
  {
    index: "12",
    name: "Speech Therapy & Voice Assessment",
    category: "Diagnostic",
    icon: <Stethoscope className="w-5 h-5 text-teal-400" />,
    description: "Professional rehabilitation for voice disorders, stammering, and post-stroke speech recovery.",
    highlights: ["Personalized voice therapy", "Stammering support", "Pediatric speech pathology"],
  },
  {
    index: "13",
    name: "Nasal & Ear Endoscopy",
    category: "Diagnostic",
    icon: <Search className="w-5 h-5 text-teal-400" />,
    description: "Diagnostic rigid and flexible endoscopy to examine deep nasal passages and middle ear structures.",
    highlights: ["High-definition micro-cam", "Immediate screen playback", "No-pain diagnostic scope"],
  },
  {
    index: "14",
    name: "Cancer Screening",
    category: "Diagnostic",
    icon: <Shield className="w-5 h-5 text-teal-400" />,
    description: "Early detection and evaluation for head, neck, larynx, and oral cavity cancers.",
    highlights: ["Endoscopy visual inspection", "High-risk lifestyle screen", "Rapid referral network"],
  },
];

const qualificationsList = [
  {
    icon: <GraduationCap className="w-5 h-5 text-teal-400" />,
    title: "MBBS",
    institution: "Maharashtra University of Health Sciences",
    description: "Foundation in medical sciences and comprehensive surgical rotations with top honors."
  },
  {
    icon: <Bookmark className="w-5 h-5 text-teal-400" />,
    title: "Diploma in Otorhinolaryngology (DLO)",
    institution: "Postgraduate Diploma in Ear, Nose & Throat Surgery",
    description: "Specializing in comprehensive clinical management, microsurgery, and advanced ENT diagnostics."
  },
  {
    icon: <Award className="w-5 h-5 text-teal-400" />,
    title: "IAOHNS Fellowship",
    institution: "Indian Academy of Head and Neck Surgery (IAHNS / IAOHNS)",
    description: "Specialized training in advanced skull base, neck oncology, and complex clinical treatments."
  }
];

const clinicsList = [
  {
    name: "Healing Hands Hospital",
    facility: "Healing Hands Hospital",
    badge: "PRIMARY LOCATION",
    address: "Universal Chowk, 167/2a, near Millat High School, Shantinagar Colony, Nagpur, Maharashtra 440002",
    timings: {
      days: "Monday - Friday",
      hours: "08:00 AM - 18:00 PM",
      weekendDays: "Saturday - Sunday",
      weekendHours: "09:00 AM - 15:00 PM"
    },
    phone: "+91 80070 45959",
    mapLink: "https://maps.google.com/?q=Healing+Hands+Hospital+Shantinagar+Nagpur",
  },
  {
    name: "Dr. Zainab Fidvi - ENT Specialist Clinic",
    facility: "Dr. Zainab Fidvi - ENT Specialist Clinic",
    badge: "PRIVATE OPD CLINIC",
    address: "4th Floor, Darshini Commercial Complex, Azam Shah Chowk (Azad Chowk), opposite Somani Nursing Home, Block Number 8, Mangalwari, Nagpur, Maharashtra 440008",
    timings: {
      days: "Monday - Friday",
      hours: "08:00 AM - 07:00 PM",
      weekendDays: "Saturday - Sunday",
      weekendHours: "Closed"
    },
    phone: "+91 77698 89767",
    mapLink: "https://maps.google.com/?q=Darshini+Commercial+Complex+Azam+Shah+Chowk+Nagpur",
  },
];

const trustList = [
  {
    title: "Ethical & Clear Advice",
    description: "Known for her honest diagnoses, high integrity, and clear explanations of disease conditions, medications, and surgical options."
  },
  {
    title: "Compassionate Approach",
    description: "Provides friendly and reassuring care for anxious children facing tonsil issues and elderly patients with age-related hearing decline."
  },
  {
    title: "Advanced Surgical Training",
    description: "Specialized in modern, minimally invasive techniques such as FESS (sinus surgery), eardrum microsurgery, and complex thyroid cases."
  },
  {
    title: "Multi-Specialty Care",
    description: "Collaborates closely with head-neck oncologists, radiologists, speech pathologists, and pediatricians to deliver comprehensive therapies."
  },
  {
    title: "High Surgical Outcomes",
    description: "Demonstrates consistently high success rates in eardrum grafting (tympanoplasty), septal correction, and sinus cavity recovery."
  },
  {
    title: "Fellowship Accredited",
    description: "Recognized Fellow of the Indian Academy of Head and Neck Surgery (IAOHNS), certifying elite professional standard."
  }
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Clinics", href: "#clinics" },
  { label: "Why Choose Her", href: "#why-choose-her" },
];

/* ───────────── MAIN COMPONENT ───────────── */

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Surgical" | "Diagnostic">("All");
  
  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    suite: "",
    service: "",
    date: "",
    notes: "",
  });
  const [bookingDone, setBookingDone] = useState(false);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setBookingForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.phone || !bookingForm.suite || !bookingForm.service || !bookingForm.date) {
      alert("Please complete all required fields.");
      return;
    }
    setBookingDone(true);
  };

  const resetBooking = () => {
    setBookingForm({ name: "", phone: "", suite: "", service: "", date: "", notes: "" });
    setBookingDone(false);
    setIsBookingOpen(false);
  };

  // Live filter & search handler
  const filteredServices = useMemo(() => {
    return servicesList.filter((service) => {
      const matchesCategory =
        selectedCategory === "All" || service.category === selectedCategory;
      const matchesSearch =
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-[#090d1a] text-slate-100 antialiased relative selection:bg-teal-500/20 selection:text-teal-400">

      {/* ════════════ NAVBAR ════════════ */}
      <header className="sticky top-0 z-50 bg-[#090d1a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 h-[76px] sm:h-[84px] flex items-center justify-between">
          
          {/* Logo Branding */}
          <a href="#home" className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white shadow-md shadow-teal-500/15 shrink-0 transition-transform group-hover:scale-[1.04]">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-outfit text-[17px] sm:text-[19px] font-bold text-white tracking-tight group-hover:text-teal-400 transition-colors leading-tight">
                Dr. Zainab Fidvi
              </span>
              <span className="text-[10px] font-bold text-teal-400 tracking-widest uppercase mt-0.5">
                ENT Specialist & Surgeon
              </span>
            </div>
          </a>

          {/* Desktop Minimalist Nav */}
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[14.5px] font-medium text-slate-300 hover:text-teal-400 transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-teal-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              className="p-2.5 rounded-xl border border-white/10 text-yellow-400 hover:bg-white/5 transition-all"
              title="Aesthetic Light Mode Toggle"
              aria-label="Toggle styling theme"
            >
              <Sun className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="btn-premium-primary !py-3 !px-5 !text-[13.5px]"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Action */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Action Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/5 bg-[#090d1a]/95 backdrop-blur-lg shadow-xl animate-fade-in absolute w-full left-0 z-50">
            <div className="px-6 py-6 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3.5 rounded-xl text-[15.5px] font-semibold text-slate-300 hover:bg-white/5 hover:text-teal-400 transition-all"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 mt-2 border-t border-white/5 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsBookingOpen(true);
                  }}
                  className="btn-premium-primary w-full !py-3.5 !text-[14.5px]"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ════════════ HERO SECTION (EDITORIAL ASYMMETRICAL SPLIT) ════════════ */}
      <section id="home" className="relative overflow-hidden z-10 pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-[96px]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[52fr_48fr] gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="flex flex-col gap-6 sm:gap-8 text-left animate-fade-in-up">
              
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/20 text-[11px] font-bold tracking-widest text-teal-400 uppercase self-start">
                <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse shrink-0" />
                TOP RATED ENT SPECIALIST IN NAGPUR
              </div>
              
              <h1 className="font-outfit text-4xl sm:text-6xl lg:text-[4.35rem] font-bold text-white leading-[1.08] tracking-tighter">
                Advanced & Gentle <br />
                <span className="bg-gradient-to-r from-teal-400 via-teal-300 to-sky-300 bg-clip-text text-transparent">ENT Care</span> for You
              </h1>
              
              <div className="flex flex-col gap-2">
                <p className="font-outfit font-bold text-lg sm:text-xl text-teal-300">
                  Dr. Zainab Fidvi <span className="text-slate-400 text-sm sm:text-base font-semibold block sm:inline sm:ml-2">MBBS, DLO, IAOHNS Fellow</span>
                </p>
                <p className="text-slate-300 text-base sm:text-lg font-normal leading-relaxed max-w-[560px] mt-2">
                  Widely regarded as the Best ENT Specialist in Nagpur, Dr. Zainab Fidvi leads the ENT Department at Healing Hands Hospital, providing ethical, accurate, and advanced surgeries and clinical care.
                </p>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 pt-2">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="btn-premium-primary text-sm sm:text-base font-bold shadow-lg"
                >
                  <Calendar className="w-5 h-5 shrink-0" />
                  Book Appointment
                </button>
                <a
                  href="#services"
                  className="btn-premium-secondary text-sm sm:text-base font-bold"
                >
                  Explore Services
                  <ChevronRight className="w-4 h-4 text-teal-400 shrink-0 ml-1" />
                </a>
              </div>

              {/* Minimal Trust Details */}
              <div className="flex flex-wrap justify-start gap-x-8 gap-y-3.5 pt-6 border-t border-white/5 mt-4">
                <div className="flex items-center gap-2.5">
                  <Check className="w-5 h-5 text-teal-400 shrink-0" />
                  <span className="text-[13px] font-semibold text-slate-300">Healing Hands Hospital</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-5 h-5 text-teal-400 shrink-0" />
                  <span className="text-[13px] font-semibold text-slate-300">Affordable Treatments</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-5 h-5 text-teal-400 shrink-0" />
                  <span className="text-[13px] font-semibold text-slate-300">Advanced FESS & Neck Surgery</span>
                </div>
              </div>
            </div>

            {/* Right Cinematic Frame Column */}
            <div className="flex justify-center lg:justify-end relative w-full">
              <div className="relative w-full max-w-[420px] sm:max-w-[460px] aspect-[4/5] shrink-0 animate-float-premium">
                
                {/* Glow Backdrop Mesh */}
                <div className="absolute inset-[-20px] rounded-[3rem] bg-gradient-to-br from-teal-500/20 via-teal-700/5 to-sky-400/10 blur-3xl -z-10" />
                
                {/* Dual Border Fine Presentation Frame */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-teal-500 via-slate-800 to-teal-700 p-[1.5px] shadow-2xl">
                  <div className="relative w-full h-full rounded-[2.4rem] overflow-hidden bg-slate-900 border-4 border-[#090d1a]">
                    <Image
                      src="/Zinab-Fidvi.webp"
                      alt="Dr. Zainab Fidvi — Leading ENT Specialist & Surgeon"
                      fill
                      priority
                      className="object-cover object-top hover:scale-[1.03] transition-transform duration-700"
                      sizes="(max-width: 480px) 420px, (max-width: 768px) 460px, 500px"
                    />
                    
                    {/* Visual Fine Shadow Text Panel */}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/45 to-transparent p-6 text-left">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-pulse" />
                        <span className="text-[9px] font-bold text-teal-300 tracking-widest uppercase">
                          Dr. Zainab Fidvi
                        </span>
                      </div>
                      <p className="font-outfit font-bold text-white text-lg sm:text-xl leading-none">
                        Lead ENT Surgeon & Specialist
                      </p>
                    </div>
                  </div>
                </div>

                {/* Ambient Subtle Accent Floating Card */}
                <div className="absolute bottom-6 right-4 sm:-right-6 bg-slate-900/90 backdrop-blur-md py-3 px-4 rounded-2xl shadow-xl border border-white/10 flex items-center gap-3 max-w-[210px] sm:max-w-none">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 shrink-0 border border-teal-500/20">
                    <Shield className="w-5 h-5 animate-pulse" />
                  </div>
                  <div className="text-left">
                    <p className="font-outfit font-bold text-[13px] text-white leading-tight">
                      100% Ethical Advice
                    </p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      No Unnecessary Diagnostics
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════ ABOUT DR. ZAINAB FIDVI (EDITORIAL STATEMENT) ════════════ */}
      <section id="about" className="py-20 sm:py-28 bg-[#0d1527] relative z-10 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 w-full">
          
          <div className="relative text-left">
            {/* Background Watermark Overlap Fix */}
            <div className="absolute -left-2 -top-12 text-[7rem] sm:text-[9.5rem] select-none font-bold text-slate-800/10 tracking-tighter leading-none pointer-events-none z-0">
              About
            </div>
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-800/70 border border-white/5 text-[10px] font-bold tracking-widest text-slate-300 uppercase mb-4 relative z-10">
              PROFESSIONAL PROFILE
            </div>
            
            <h2 className="font-outfit text-3xl sm:text-4.5xl font-bold text-white tracking-tight mb-12 relative z-10">
              About Dr. Zainab Fidvi
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 items-start">
            
            {/* Bio Column */}
            <div className="space-y-6 text-left relative z-10">
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                Dr. Zainab Fidvi is widely regarded as the <strong className="text-teal-400 font-semibold">Best ENT Specialist in Nagpur</strong>, offering advanced and compassionate care in all areas of ear, nose, and throat health. She leads the ENT Department at Healing Hands Hospital with a focus on accurate diagnosis, modern treatments, and personalized attention for patients of all age groups.
              </p>
              
              <p className="text-slate-300 text-base leading-relaxed font-normal">
                She leads the ENT Department at <strong className="text-white font-semibold">Healing Hands Hospital</strong> with a focus on accurate diagnosis, modern treatments, and personalized attention for patients of all age groups. With years of clinical experience, she has become a trusted name for ENT surgeries, allergy treatments, pediatric ENT, and cancer screening. Her gentle approach and expertise in both surgical and non-surgical ENT care make her one of the most preferred ENT specialists in the region.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="btn-premium-primary text-sm font-bold shadow-md"
                >
                  Consult Now
                </button>
                <a
                  href="tel:+917769889767"
                  className="flex items-center gap-2 text-[14.5px] font-bold text-teal-400 hover:text-teal-300 transition-colors px-4 py-3 rounded-xl hover:bg-white/5"
                >
                  <Phone className="w-4 h-4" />
                  Call Clinic
                </a>
              </div>
            </div>

            {/* Qualifications Card */}
            <div className="glass-premium p-6 sm:p-8 bg-slate-900/60 border border-white/5 rounded-3xl relative z-10">
              <h3 className="font-outfit text-xl font-bold text-white mb-6 border-b border-white/5 pb-4 text-left">
                Qualifications & Accreditations
              </h3>
              
              <div className="space-y-6">
                {qualificationsList.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start text-left">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 border border-teal-500/20 shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-outfit font-bold text-[15px] sm:text-base text-white">
                        {item.title}
                      </h4>
                      <p className="text-[12px] text-teal-400 font-semibold tracking-wide">
                        {item.institution}
                      </p>
                      <p className="text-[12.5px] text-slate-400 mt-1 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* ════════════ SPECIALIZED PRACTICE AREAS (SERVICES) ════════════ */}
      <section id="services" className="py-20 sm:py-28 bg-[#090d1a] relative z-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 w-full text-left">
          
          {/* Header */}
          <div className="max-w-[700px] mb-12 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/20 text-[10px] font-bold tracking-widest text-teal-400 uppercase">
              TREATMENTS & DIAGNOSTICS
            </div>
            <h2 className="font-outfit text-3xl sm:text-4.5xl font-bold text-white tracking-tight">
              Comprehensive ENT Services
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Providing high-quality medical, microscopic, and endoscopic interventions using state-of-the-art diagnostics and surgical techniques.
            </p>
          </div>

          {/* Interactive Filters Grid Area */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 border-b border-white/5 pb-8 mb-10">
            
            {/* Custom Tabs */}
            <div className="flex flex-wrap items-center gap-2 bg-slate-900/60 p-1.5 rounded-2xl border border-white/5 self-start">
              {(["All", "Surgical", "Diagnostic"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl text-[13px] font-bold tracking-wide transition-all cursor-pointer ${
                    (cat === "All" && selectedCategory === "All") ||
                    (cat === "Surgical" && selectedCategory === "Surgical") ||
                    (cat === "Diagnostic" && selectedCategory === "Diagnostic")
                      ? "bg-teal-500 text-white shadow-md shadow-teal-500/15"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {cat === "All"
                    ? "All Specialties"
                    : cat === "Surgical"
                    ? "Surgical Treatments"
                    : "Clinical & Diagnostic"}
                </button>
              ))}
            </div>

            {/* Search Input Box */}
            <div className="relative max-w-sm w-full">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatments..."
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-900/60 border border-white/10 text-[13.5px] text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-semibold"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Grid Cards (Spacious Practice Blocks) */}
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredServices.map((service) => (
                <div
                  key={service.index}
                  className="glass-premium bg-slate-900/40 border border-white/5 p-6 sm:p-8 flex flex-col justify-between group h-full hover:border-teal-500/30 transition-all relative overflow-hidden"
                >
                  {/* Subtle Glowing Hover Accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/10 transition-colors pointer-events-none" />

                  <div className="space-y-6 text-left">
                    {/* Index & Badge */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold tracking-widest px-3 py-1 rounded-full border ${
                        service.category === "Surgical"
                          ? "text-rose-400 bg-rose-500/10 border-rose-500/20"
                          : "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
                      }`}>
                        {service.category.toUpperCase()}
                      </span>
                      <span className="text-[2.2rem] font-bold text-slate-800/40 select-none font-outfit leading-none">
                        {service.index}
                      </span>
                    </div>

                    {/* Icon, Title & Description */}
                    <div className="space-y-3">
                      <div className="w-11 h-11 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 border border-teal-500/20 shrink-0">
                        {service.icon}
                      </div>
                      <h3 className="font-outfit text-[18px] sm:text-xl font-bold text-white group-hover:text-teal-400 transition-colors pt-2">
                        {service.name}
                      </h3>
                      <p className="text-[13.5px] leading-relaxed text-slate-400 font-normal">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Highlights list details */}
                  <div className="pt-6 mt-8 border-t border-white/5 space-y-2.5 text-left">
                    {service.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[12.5px] font-semibold text-slate-300">
                        <Check className="w-4 h-4 text-teal-400 shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                    
                    {/* Small Action shortcut */}
                    <button
                      onClick={() => {
                        setBookingForm((prev) => ({ ...prev, service: service.name }));
                        setIsBookingOpen(true);
                      }}
                      className="pt-4 text-[12.5px] font-bold text-teal-400 group-hover:text-teal-300 flex items-center gap-1 transition-colors cursor-pointer w-full text-left"
                    >
                      Request consultation
                      <ChevronRight className="w-4 h-4 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-900/20 border border-white/5 rounded-3xl">
              <p className="text-slate-400 font-semibold text-base">
                No matching specialties or treatments found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="text-teal-400 font-bold mt-4 text-[13.5px] hover:text-teal-300 cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Lower Practice Note block */}
          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/5 flex flex-col sm:flex-row items-start gap-4 sm:gap-6 text-left">
            <div className="w-12 h-12 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-500 shrink-0">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <p className="text-[13.5px] leading-relaxed text-slate-300 font-medium max-w-[620px]">
              <strong className="text-white font-semibold">Also Providing Clinical Care For:</strong> Goitre swellings, adenoid enlargement, speech delay, vocal cord nodules, acute tonsillitis in children, neck cancer screening, and computerized audiogram fittings.
            </p>
          </div>

        </div>
      </section>

      {/* ════════════ THE CLINICS (OPD CONSULTING SUITES) ════════════ */}
      <section id="clinics" className="py-20 sm:py-28 bg-[#0d1527] relative z-10 border-t border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 w-full text-left">
          
          {/* Header */}
          <div className="max-w-[700px] mb-12 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/20 text-[10px] font-bold tracking-widest text-teal-400 uppercase">
              PRACTICING LOCATIONS
            </div>
            <h2 className="font-outfit text-3xl sm:text-4.5xl font-bold text-white tracking-tight">
              Clinics & Working Hours
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Dr. Zainab Fidvi operates from two convenient clinics in Nagpur. Select a location below for address details and maps.
            </p>
          </div>

          {/* Premium Layout Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {clinicsList.map((clinic) => (
              <div
                key={clinic.name}
                className="glass-premium p-6 sm:p-8 flex flex-col justify-between h-full bg-gradient-to-br from-slate-900/80 to-slate-900/40 border border-white/5"
              >
                <div className="space-y-6 text-left">
                  {/* Top line badges */}
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[9.5px] font-bold tracking-widest text-teal-400 uppercase bg-teal-500/10 border border-teal-500/20 px-3 py-1 rounded-full">
                        {clinic.badge}
                      </span>
                      <h3 className="font-outfit text-xl sm:text-2xl font-bold text-white mt-4 leading-snug">
                        {clinic.facility}
                      </h3>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/20 shadow-sm shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Clinic Parameters details */}
                  <div className="space-y-4 pt-4 text-[13.5px] font-normal leading-relaxed text-slate-300 border-t border-white/5">
                    <div className="flex gap-3">
                      <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                      <p className="text-slate-300 font-semibold">{clinic.address}</p>
                    </div>
                    
                    <div className="flex gap-3">
                      <Clock className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p><strong className="text-white">{clinic.timings.days}:</strong> {clinic.timings.hours}</p>
                        <p><strong className="text-white">{clinic.timings.weekendDays}:</strong> {clinic.timings.weekendHours}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3 pt-2">
                      <Phone className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                      <div className="text-left">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-0.5">
                          Appointment Desk
                        </span>
                        <a
                          href={`tel:${clinic.phone.replace(/\s+/g, "")}`}
                          className="font-bold text-white hover:text-teal-400 transition-colors text-base"
                        >
                          {clinic.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Suite Action Buttons */}
                <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setBookingForm((prev) => ({ ...prev, suite: clinic.facility }));
                      setIsBookingOpen(true);
                    }}
                    className="btn-premium-primary flex-1 !py-3.5 !text-[13px]"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    Call Hospital
                  </button>
                  <a
                    href={clinic.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium-secondary flex-1 !py-3.5 !text-[13px] text-center"
                  >
                    Google Maps Directions
                    <ArrowUpRight className="w-4 h-4 shrink-0 ml-1 opacity-70" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ════════════ WHY PATIENTS TRUST SECTION ════════════ */}
      <section id="why-choose-her" className="py-20 sm:py-28 bg-[#090d1a] relative z-10 border-t border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 w-full text-left">
          
          {/* Header */}
          <div className="max-w-[700px] mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/20 text-[10px] font-bold tracking-widest text-teal-400 uppercase">
              PATIENT FIRST PHILOSOPHY
            </div>
            <h2 className="font-outfit text-3xl sm:text-4.5xl font-bold text-white tracking-tight">
              Why Patients Trust Dr. Zainab Fidvi
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Dedicated to providing long-term relief, improving quality of life, and setting high standards of clinical outcomes.
            </p>
          </div>

          {/* Clean Trust Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {trustList.map((card, idx) => (
              <div
                key={idx}
                className="glass-premium bg-slate-900/30 border border-white/5 p-6 sm:p-8 flex flex-col justify-between group hover:border-teal-500/20 transition-all rounded-3xl"
              >
                <div className="space-y-4 text-left">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center border border-teal-500/20 shrink-0 mb-4">
                    <Check className="w-5 h-5 text-teal-400" />
                  </div>
                  <h3 className="font-outfit text-[17px] sm:text-lg font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-slate-400 font-normal">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ════════════ CALL TO ACTION BANNER (CINEMATIC NAVY) ════════════ */}
      <section className="relative py-20 bg-gradient-to-r from-teal-600 via-teal-700 to-teal-800 text-white overflow-hidden z-10">
        
        {/* Glow Nodes details */}
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-teal-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-sky-300/10 rounded-full blur-3xl" />

        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-12 w-full text-center space-y-8 flex flex-col items-center">
          <h2 className="font-outfit text-3xl sm:text-5xl font-bold text-white leading-tight tracking-tight max-w-[800px]">
            Take Control of Your Ear, Nose & Throat Health
          </h2>
          
          <p className="text-teal-100 text-sm sm:text-base sm:text-lg max-w-[650px] leading-relaxed font-normal opacity-90">
            Schedule an expert clinical consultation or diagnostic assessment with Dr. Zainab Fidvi today.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-3 w-full sm:w-auto">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="px-8 py-4 bg-white text-teal-700 hover:bg-slate-50 font-bold rounded-2xl shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all w-full sm:w-auto text-sm sm:text-[15px] cursor-pointer"
            >
              Book an Appointment
            </button>
            <a
              href="tel:+917769889767"
              className="px-8 py-4 border border-white/20 hover:border-white/50 hover:bg-white/5 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all w-full sm:w-auto text-sm sm:text-[15px]"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* ════════════ FOOTER ════════════ */}
      <footer className="bg-slate-950 text-slate-400 py-16 sm:py-24 border-t border-white/5 relative z-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-8 mb-16 text-left">
            
            {/* Column 1 - Brand */}
            <div className="space-y-5">
              <div className="flex items-center justify-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <p className="font-outfit font-bold text-white text-[17px] leading-tight">
                    Dr. Zainab Fidvi
                  </p>
                  <p className="text-[9px] text-teal-400 font-bold tracking-widest uppercase mt-0.5">
                    BEST ENT SPECIALIST IN NAGPUR
                  </p>
                </div>
              </div>
              
              <p className="text-[13px] sm:text-[14px] leading-relaxed text-slate-400 font-normal">
                Providing advanced medical and surgical treatments for Ear, Nose, Throat, and Head/Neck oncology in Nagpur. Available for consultations at Hospital and Private OPD suites.
              </p>
              
              <div className="pt-2 text-left">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                  OPD & APPOINTMENTS
                </p>
                <a href="tel:+917769889767" className="text-xl font-bold text-white hover:text-teal-400 transition-colors">
                  +91 77698 89767
                </a>
              </div>
            </div>

            {/* Column 2 - Links */}
            <div className="space-y-5 text-left md:pl-12">
              <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-widest">
                NAVIGATION
              </h4>
              <ul className="space-y-3.5 text-[13.5px] font-medium text-left">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="hover:text-white text-slate-400 transition-colors flex items-center justify-start gap-1">
                      <ChevronRight className="w-3.5 h-3.5 text-slate-700" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 - Helplines */}
            <div className="space-y-5 text-left">
              <h4 className="font-outfit text-xs font-bold text-white uppercase tracking-widest">
                EMERGENCY & APPOINTMENTS
              </h4>
              <ul className="space-y-5 text-[13.5px] font-medium">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                      Healing Hands Hospital
                    </p>
                    <a href="tel:+918007045959" className="font-bold text-white hover:text-teal-400 transition-colors">
                      +91 80070 45959
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                      Dr. Zainab Fidvi - Best ENT Specialist in Nagpur
                    </p>
                    <a href="tel:+917769889767" className="font-bold text-white hover:text-teal-400 transition-colors">
                      +91 77698 89767
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Disclaimers & Licensing */}
          <div className="flex flex-col md:flex-row items-start justify-between gap-6 text-left text-xs text-slate-500 font-medium border-t border-white/5 pt-8">
            <div>
              <p className="text-slate-400">Dr. Zainab Fidvi — Best ENT Specialist & Surgeon in Nagpur</p>
              <p className="mt-1 opacity-75">&copy; {new Date().getFullYear()} All Rights Reserved.</p>
            </div>
            <p className="max-w-md leading-relaxed opacity-70">
              <strong className="text-slate-400">Disclaimer:</strong> The contents of this website are for informational purposes only and do not substitute professional medical advice, diagnosis, or treatment. Always consult Dr. Zainab Fidvi or a qualified physician regarding any medical concerns.
            </p>
          </div>
        </div>
      </footer>

      {/* ════════════ ELITE SPECIALIST BOOKING MODAL ════════════ */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          
          {/* Backdrop Blur */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md" onClick={resetBooking} />

          {/* Modal layout */}
          <div className="relative bg-slate-900 rounded-3xl max-w-md w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-fade-in-up z-10 border border-white/10">
            
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between shrink-0 bg-slate-950/40 text-left">
              <div>
                <h3 className="font-outfit text-[18px] sm:text-xl font-bold text-white">
                  Request Consultation
                </h3>
                <p className="text-xs text-teal-400 mt-0.5 font-bold">
                  Dr. Zainab Fidvi • Micro-Precision ENT Care
                </p>
              </div>
              <button
                onClick={resetBooking}
                className="p-2 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                title="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form */}
            <div className="overflow-y-auto flex-1 p-6 bg-slate-900">
              {bookingDone ? (
                <div className="text-center py-8 space-y-6">
                  <div className="w-14 h-14 bg-teal-500/10 border border-teal-500/30 text-teal-400 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <Check className="w-7 h-7 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-lg text-white">
                      Consultation Requested!
                    </h4>
                    <p className="text-[13.5px] text-slate-400 mt-2.5 max-w-xs mx-auto leading-relaxed font-normal">
                      Thank you, <strong className="text-white font-semibold">{bookingForm.name}</strong>. Our specialty desk will contact you within 2 hours to finalize your scheduled time.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href="tel:+917769889767"
                      className="btn-premium-primary flex-1 !py-3 !text-[13.5px] font-bold"
                    >
                      <Phone className="w-4 h-4 shrink-0" /> Call to Confirm
                    </a>
                    <button
                      onClick={resetBooking}
                      className="btn-premium-secondary flex-1 !py-3 !text-[13.5px] font-bold"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  
                  {/* Name */}
                  <div>
                    <label htmlFor="modal-name" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Rajesh Kumar"
                      value={bookingForm.name}
                      onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-[13.5px] text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-semibold"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="modal-phone" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={bookingForm.phone}
                      onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-[13.5px] text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-semibold"
                    />
                  </div>

                  {/* Consulting Suite */}
                  <div>
                    <label htmlFor="modal-suite" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                      Consulting Suite *
                    </label>
                    <select
                      id="modal-suite"
                      name="suite"
                      required
                      value={bookingForm.suite}
                      onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-[13.5px] text-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-bold cursor-pointer"
                    >
                      <option value="" className="bg-slate-900">— Select Location Suite —</option>
                      <option value="Healing Hands Hospital" className="bg-slate-900">Healing Hands Hospital (Shantinagar)</option>
                      <option value="Dr. Zainab Specialty OPD" className="bg-slate-900">Dr. Zainab Specialty Clinic (Mangalwari)</option>
                    </select>
                  </div>

                  {/* Service Practice */}
                  <div>
                    <label htmlFor="modal-service" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                      Practice Area / Concern *
                    </label>
                    <select
                      id="modal-service"
                      name="service"
                      required
                      value={bookingForm.service}
                      onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-[13.5px] text-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-bold cursor-pointer"
                    >
                      <option value="" className="bg-slate-900">— Select Service Specialty —</option>
                      <option value="Thyroid & Neck Surgeries" className="bg-slate-900">Thyroid & Head-Neck Surgery</option>
                      <option value="Sinus Surgeries (FESS)" className="bg-slate-900">Sinus Surgery (FESS)</option>
                      <option value="Septoplasty & Rhinoplasty" className="bg-slate-900">Septoplasty & Rhinoplasty</option>
                      <option value="Tonsillectomy & Adenoidectomy" className="bg-slate-900">Tonsillectomy & Adenoidectomy</option>
                      <option value="Ear Surgeries (Tympanoplasty)" className="bg-slate-900">Microscopic Ear Surgery (Tympanoplasty)</option>
                      <option value="ENT Cancer Surgeries" className="bg-slate-900">ENT Cancer Surgeries</option>
                      <option value="Vocal Cord Surgeries" className="bg-slate-900">Vocal Cord Surgeries</option>
                      <option value="Hearing Tests & Aids" className="bg-slate-900">Hearing Tests & Aids</option>
                      <option value="Vertigo & Balance Rehab" className="bg-slate-900">Vertigo & Balance Rehab</option>
                      <option value="Allergy & Sinus Clinic" className="bg-slate-900">Allergy & Sinus Clinic</option>
                      <option value="Pediatric ENT Care" className="bg-slate-900">Pediatric ENT Care</option>
                      <option value="Speech Therapy & Voice Assessment" className="bg-slate-900">Speech Therapy & Voice Assessment</option>
                      <option value="Nasal & Ear Endoscopy" className="bg-slate-900">Nasal & Ear Endoscopy</option>
                      <option value="Cancer Screening" className="bg-slate-900">Cancer Screening</option>
                    </select>
                  </div>

                  {/* Date */}
                  <div>
                    <label htmlFor="modal-date" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                      Consultation Date *
                    </label>
                    <input
                      id="modal-date"
                      type="date"
                      name="date"
                      required
                      value={bookingForm.date}
                      onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-[13.5px] text-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-bold cursor-pointer"
                    />
                  </div>

                  {/* Notes */}
                  <div>
                    <label htmlFor="modal-notes" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                      Clinical Symptoms (Optional)
                    </label>
                    <textarea
                      id="modal-notes"
                      name="notes"
                      rows={2}
                      placeholder="Describe primary concerns, e.g. sinus block, hearing changes..."
                      value={bookingForm.notes}
                      onChange={handleInput}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-[13.5px] text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all resize-none font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-premium-primary w-full !py-3.5 !text-[14px] mt-2 cursor-pointer shadow-lg"
                  >
                    Submit Consultation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Editorial Glowing Ambiance Details */}
      <div className="absolute top-[8%] right-[-100px] w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[35%] left-[-200px] w-[550px] h-[550px] bg-sky-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-[15%] right-[-50px] w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
    </div>
  );
}
