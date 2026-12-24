"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Mail,
  Menu,
  MessageCircle,
  Moon,
  Sparkles,
  Sun,
  X,
  Briefcase,
  Layout,
  Smartphone,
  PenTool,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  ProjectItem,
  UIUX_EXPERIENCE,
  UIUX_SKILLS,
} from "@/data/portfolio";

const PROJECT_ORDER = [
  "bungkusin",
  "mitreka-design-system",
  "cits-design-system",
  "pir-bkpm",
  "taskflow-mobile",
  "asabri-mobile",
  "simpel-komdigi",
  "inline-esdm",
  "psd-bkpm",
  "graha-niaga",
  "freigo-website",
];

const ORDERED_PROJECTS = [...PROJECTS].sort(
  (a, b) => PROJECT_ORDER.indexOf(a.id) - PROJECT_ORDER.indexOf(b.id)
);

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [isDark, setIsDark] = useState<boolean>(true);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const initialDark = saved ? saved === "dark" : media.matches;
    setIsDark(initialDark);
    document.documentElement.classList.toggle("dark", initialDark);

    const onChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem("theme")) {
        setIsDark(e.matches);
        document.documentElement.classList.toggle("dark", e.matches);
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const slideBy = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    const offset = sliderRef.current.clientWidth * 0.8;
    sliderRef.current.scrollBy({
      left: dir === "left" ? -offset : offset,
      behavior: "smooth",
    });
  };

  const handleSliderScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 0) return;
    const progress = scrollLeft / maxScroll;
    setActiveSlide(Math.min(4, Math.max(0, Math.round(progress * 4))));
  };

  const goToSlide = (idx: number) => {
    if (!sliderRef.current) return;
    const maxScroll = sliderRef.current.scrollWidth - sliderRef.current.clientWidth;
    sliderRef.current.scrollTo({
      left: (maxScroll * idx) / 4,
      behavior: "smooth",
    });
    setActiveSlide(idx);
  };

  const openModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveImageIdx(0);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setActiveImageIdx(0);
  };

  const skillIcons = [PenTool, Layers, Sparkles, Layout];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050914] dark:text-slate-100 relative bg-grid-pattern transition-colors duration-300">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute top-[45%] -right-40 h-[360px] w-[360px] rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 pt-4 pb-2 px-4 sm:px-6 bg-gradient-to-b from-slate-50 via-slate-50/85 dark:from-[#050914] dark:via-[#050914]/85 to-transparent">
        <div className="glass-card relative mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-3">
          <a
            href="#"
            aria-label="EF Portfolio Home"
            className="group flex items-center"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#5B9CF6] via-[#78B2FA] to-[#38BDF8] p-[1.5px] shadow-md shadow-sky-400/25 transition group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-[#070D1D]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 6.5H11M4 12H9.5M4 17.5H11M4 6.5V17.5"
                    stroke="url(#ef-grad)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 6.5H20M14 12H18.5M14 6.5V17.5"
                    className="stroke-slate-900 dark:stroke-slate-50"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="19.5" cy="17" r="1.5" fill="#78B2FA" />
                  <defs>
                    <linearGradient
                      id="ef-grad"
                      x1="4"
                      y1="6.5"
                      x2="11"
                      y2="17.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#98C7FF" />
                      <stop offset="1" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 absolute left-1/2 -translate-x-1/2">
            <a href="#keahlian" className="hover:text-slate-900 dark:hover:text-white transition">
              Keahlian
            </a>
            <a href="#portofolio" className="hover:text-slate-900 dark:hover:text-white transition">
              Portofolio
            </a>
            <a href="#pengalaman" className="hover:text-slate-900 dark:hover:text-white transition">
              Pengalaman
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Light/Dark Mode"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/10 transition"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#5B9CF6] via-[#78B2FA] to-[#98C7FF] px-4 py-2 text-xs font-semibold text-white dark:text-[#050914] hover:from-[#6DA8F8] hover:to-[#A8D0FF] transition"
            >
              Hubungi
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="md:hidden inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-100 p-2 text-slate-700 hover:bg-slate-200 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/10 transition"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="glass-card md:hidden absolute left-4 right-4 sm:left-6 sm:right-6 top-full mt-1 mx-auto max-w-5xl rounded-2xl p-4 z-50">
            <nav className="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              <a
                href="#keahlian"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-200/60 dark:hover:bg-white/5 transition"
              >
                Keahlian
              </a>
              <a
                href="#portofolio"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-200/60 dark:hover:bg-white/5 transition"
              >
                Portofolio
              </a>
              <a
                href="#pengalaman"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-slate-200/60 dark:hover:bg-white/5 transition"
              >
                Pengalaman
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="relative z-10 overflow-x-clip">
        {/* Hero Section */}
        <section className="mx-auto flex min-h-[calc(100vh-84px)] max-w-5xl flex-col items-center justify-center px-4 sm:px-6 py-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300 mb-6 sm:mb-8">
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            <span>UI/UX Designer • Available for Projects</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-normal text-slate-900 dark:text-white leading-[1.18]">
            {PROFILE.name}
            <span className="block mt-2 pb-2 bg-gradient-to-r from-blue-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
              UI/UX Design Portfolio
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-normal text-slate-600 dark:text-slate-400 leading-relaxed">
            {PROFILE.bio}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#portofolio"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5B9CF6] via-[#78B2FA] to-[#98C7FF] px-6 py-2.5 text-sm font-semibold text-white dark:text-[#050914] hover:from-[#6DA8F8] hover:to-[#A8D0FF] transition"
            >
              <span>Lihat Portofolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#pengalaman"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/10 transition"
            >
              <Briefcase className="h-4 w-4" />
              <span>Lihat Pengalaman</span>
            </a>
          </div>
        </section>

        {/* Skills Bento Grid */}
        <section id="keahlian" data-reveal className="relative scroll-mt-24 mx-auto flex min-h-[calc(100vh-88px)] max-w-5xl flex-col justify-center px-4 sm:px-6 py-8">
          <div className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-48 w-48 sm:h-72 sm:w-72 md:h-80 md:w-80 rounded-full bg-blue-600/15 blur-[100px] sm:blur-[130px]" />
          <div className="text-center mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Keahlian Utama
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
              Fokus Pada Pengalaman Pengguna
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {UIUX_SKILLS.map((skill, idx) => {
              const Icon = skillIcons[idx % skillIcons.length];
              return (
                <div
                  key={skill.title}
                  className="glass-card rounded-2xl p-4 sm:p-5 transition duration-300"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-500/25 text-blue-400 mb-3">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                    {skill.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm font-normal text-slate-600 dark:text-slate-400 leading-relaxed">
                    {skill.description}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {skill.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Portfolio Showcase */}
        <section id="portofolio" data-reveal className="relative scroll-mt-24 mx-auto flex min-h-[calc(100vh-88px)] max-w-6xl flex-col justify-center px-4 sm:px-6 py-10">
          <div className="pointer-events-none absolute -right-24 top-1/3 h-56 w-56 sm:h-80 sm:w-80 md:h-96 md:w-96 rounded-full bg-sky-500/15 blur-[110px] sm:blur-[140px]" />
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Karya Pilihan
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-white">
              Portofolio UI/UX Design
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Geser atau klik kartu proyek untuk melihat detail dan galeri screen.
            </p>
          </div>

          {/* Project 1-Row Slider with Side Arrows */}
          <div className="relative">
            <button
              onClick={() => slideBy("left")}
              aria-label="Geser kiri"
              className="absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-md backdrop-blur-md hover:bg-white dark:border-white/15 dark:bg-[#0A1020]/90 dark:text-slate-200 dark:hover:bg-[#111A30] transition"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              onClick={() => slideBy("right")}
              aria-label="Geser kanan"
              className="absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-md backdrop-blur-md hover:bg-white dark:border-white/15 dark:bg-[#0A1020]/90 dark:text-slate-200 dark:hover:bg-[#111A30] transition"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div
              ref={sliderRef}
              onScroll={handleSliderScroll}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {ORDERED_PROJECTS.map((project) => (
                <div
                  key={project.id}
                  onClick={() => openModal(project)}
                  className="group glass-card w-[85%] sm:w-[48%] lg:w-[32%] shrink-0 snap-start rounded-2xl overflow-hidden cursor-pointer transition duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#0a1226]">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                      {project.client} • {project.year}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-400 transition">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm font-normal text-slate-600 dark:text-slate-400 line-clamp-2 flex-1">
                      {project.summary}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/10">
                      <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#5B9CF6] via-[#78B2FA] to-[#98C7FF] px-4 py-2 text-xs font-semibold text-white dark:text-[#050914] group-hover:from-[#6DA8F8] group-hover:to-[#A8D0FF] transition">
                        Lihat Detail <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Dot Pagination */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {[0, 1, 2, 3, 4].map((dot) => (
              <button
                key={dot}
                onClick={() => goToSlide(dot)}
                aria-label={`Slide ${dot + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  activeSlide === dot
                    ? "w-7 bg-[#78B2FA]"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-white/20 dark:hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="pengalaman" data-reveal className="relative scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-48 w-48 sm:h-72 sm:w-72 md:h-80 md:w-80 rounded-full bg-blue-500/15 blur-[100px] sm:blur-[130px]" />
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Rekam Jejak
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-white">
              Pengalaman UI/UX Design
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {UIUX_EXPERIENCE.map((exp, idx) => (
              <div
                key={`${exp.company}-${idx}`}
                className="glass-card rounded-2xl p-5 transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-500/25 text-blue-400 shrink-0">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-blue-400">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <span className="inline-block self-start sm:self-center rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-0 sm:pl-13">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section data-reveal className="relative mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 h-44 w-44 sm:h-64 sm:w-64 rounded-full bg-sky-400/15 blur-[90px] sm:blur-[120px]" />
          <div className="glass-card rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border-blue-500/25">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
                Siap Kolaborasi di Proyek UI/UX Anda
              </h3>
              <p className="mt-2 text-sm font-normal text-slate-600 dark:text-slate-400">
                Mari diskusikan kebutuhan produk digital, redesign, atau design
                system tim Anda.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5B9CF6] via-[#78B2FA] to-[#98C7FF] px-6 py-3 text-sm font-semibold text-white dark:text-[#050914] hover:from-[#6DA8F8] hover:to-[#A8D0FF] transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat WhatsApp</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:bg-slate-100 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 transition"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-white/10 py-10 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} — UI/UX Designer.
          </p>
          <p>{PROFILE.education}</p>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white dark:border-white/15 dark:bg-[#0A1020] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              aria-label="Tutup modal"
              className="absolute top-5 right-5 rounded-lg border border-slate-200 bg-slate-100 p-2 text-slate-700 hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-10">
              <span className="inline-block rounded-md bg-blue-500/10 border border-blue-500/25 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:border-blue-500/30 dark:text-blue-300">
                {selectedProject.category}
              </span>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {selectedProject.client} • {selectedProject.role} (
                {selectedProject.year})
              </p>
            </div>

            {/* Active Preview Image */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#050914] flex items-center justify-center max-h-[55vh] sm:max-h-[460px]">
              <img
                src={selectedProject.gallery[activeImageIdx]}
                alt={`${selectedProject.title} preview ${activeImageIdx + 1}`}
                className="max-h-[55vh] sm:max-h-[460px] w-auto object-contain"
              />
            </div>

            {/* Gallery Thumbnails */}
            {selectedProject.gallery.length > 1 && (
              <div className="mt-4 flex gap-2.5 overflow-x-auto pb-2">
                {selectedProject.gallery.map((img, idx) => (
                  <button
                    key={img}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                      activeImageIdx === idx
                        ? "border-blue-500 ring-2 ring-blue-500/40"
                        : "border-slate-200 dark:border-white/10 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <p className="mt-5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {selectedProject.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
