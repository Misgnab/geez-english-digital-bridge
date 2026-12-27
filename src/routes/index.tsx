import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, CheckCheck, ChevronDown, Globe2, GraduationCap, Heart, Laptop, Leaf, Menu, MessageCircle, Sparkles, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import learningImage from "@/assets/learning.asset.json";
import { VisitSection } from "@/components/visit-section";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Selam Learning | Languages, skills & new possibilities" },
    { name: "description", content: "Discover Ge’ez, build confidence in English, and learn everyday computer skills. A welcoming place to take your next step with Selam Learning." },
    { property: "og:title", content: "Selam Learning — Small steps. New possibilities." },
    { property: "og:description", content: "Explore Ge’ez, English, and basic computer skills training." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const courses = [
  { id: "geez", title: "Ge’ez Language", subtitle: "Connect with your roots.", label: "LANGUAGE & HERITAGE", symbol: "ግዕዝ", icon: BookOpen, style: "heritage", description: "Discover a timeless language. Build a foundation in reading, writing, and understanding Ge’ez, one letter at a time.", topics: ["The Ge’ez alphabet and its sounds", "Reading and writing foundations", "Essential words and expressions", "An introduction to heritage texts"], outcome: "Begin recognizing letters, reading simple words, and exploring the language’s rich heritage." },
  { id: "english", title: "English Language", subtitle: "Find your voice in the world.", label: "LANGUAGE & COMMUNICATION", symbol: "Hello!", icon: MessageCircle, style: "english", description: "Speak with more confidence. Develop practical English for everyday conversations, study, and new opportunities.", topics: ["Everyday speaking and listening", "Useful vocabulary and pronunciation", "Reading and writing essentials", "Grammar in real-life conversations"], outcome: "Build the confidence to introduce yourself, ask questions, and communicate in everyday situations." },
  { id: "computer", title: "Basic Computer Skills", subtitle: "Make technology work for you.", label: "DIGITAL & EVERYDAY SKILLS", symbol: "", icon: Laptop, style: "digital", description: "Get comfortable with computers. Learn the essential digital skills you can put to use in your daily life and work.", topics: ["Using a computer and managing files", "Typing and creating documents", "Browsing the internet and using email", "Digital safety and everyday tools"], outcome: "Feel more comfortable using a computer, creating documents, and navigating everyday digital tasks." },
];
type Course = (typeof courses)[number];

const faqs = [
  { question: "Do I need any experience to get started?", answer: "You can start with the basics. Our course outlines introduce each subject step by step, so you can explore a new language or computer skills without prior experience." },
  { question: "Which course is right for me?", answer: "Choose Ge’ez to explore language and heritage, English to develop everyday communication, or Basic Computer Skills to get comfortable with digital tools. Open any course to see the topics and find the best fit for your goals." },
  { question: "What will I learn in the Ge’ez course?", answer: "The outline covers the Ge’ez alphabet, sounds, reading and writing foundations, essential vocabulary, and an introduction to heritage texts." },
  { question: "Where can I find fees and class schedules?", answer: "Fees, teaching locations, class schedules, and registration details have not been published yet. Please check this website for confirmed information before making plans to attend." },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [finderOpen, setFinderOpen] = useState(false);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Selam Learning home"><span className="brand-icon"><BookOpen size={25} strokeWidth={1.6} /></span><span>selam<span className="brand-sub">LEARNING</span></span></a>
          <nav className="desktop-nav" aria-label="Main navigation"><a href="#courses">Our courses</a><a href="#about">Why Selam</a><a href="#journey">How it works</a><a href="#faq">FAQs</a><a href="#visit">Find us</a></nav>
          <button className="button button-small header-cta" onClick={() => setFinderOpen(true)}>Start your journey <ArrowUpRight size={16} /></button>
          <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{[{ href: "#courses", text: "Our courses" }, { href: "#about", text: "Why Selam" }, { href: "#journey", text: "How it works" }, { href: "#faq", text: "FAQs" }, { href: "#visit", text: "Find us" }].map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.text}<ArrowUpRight size={16} /></a>)}<button className="button" onClick={() => { setMenuOpen(false); setFinderOpen(true); }}>Start your journey <ArrowRight size={16} /></button></nav>}
      </header>

      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="tiny-leaf"><Leaf size={14} /></span> A LITTLE LEARNING. A WORLD OF POSSIBILITY.</div>
            <h1 id="hero-title">Rooted in heritage.<br />Ready for <span className="handwritten">tomorrow.<svg viewBox="0 0 330 17" aria-hidden="true"><path d="M3 11Q160 -4 327 7M32 15Q173 6 295 13" /></svg></span></h1>
            <p className="hero-description">Discover Ge’ez. Speak English with confidence.<br className="desktop-break" /> Make technology part of your everyday.<br />Your next chapter starts with a simple step.</p>
            <div className="hero-actions"><a className="button" href="#courses">Explore our courses <ArrowUpRight size={18} /></a><a className="text-link" href="#about">Get to know Selam <ArrowRight size={17} /></a></div>
            <div className="hero-note"><span className="note-icon"><Heart size={16} /></span><span>A welcoming place to learn. A brighter way forward.</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><img src={learningImage.url} alt="Three young adult learners sharing a notebook and laptop in a sunlit classroom" width={1152} height={1440} fetchPriority="high" /><div className="image-caption"><span className="caption-dot" /> GROW TOGETHER, ONE STEP AT A TIME</div></div>
            <div className="heritage-stamp" aria-hidden="true"><span>ሰላም</span><small>HELLO, POSSIBILITY.</small></div>
            <div className="floating-note"><span className="floating-icon"><GraduationCap size={25} /></span><div><strong>Small steps. Big possibilities.</strong><span>Learning that stays with you.</span></div><Sparkles className="note-spark" size={20} /></div>
            <span className="photo-flourish" aria-hidden="true">✳</span>
          </div>
        </section>

        <div className="benefit-strip"><div className="container benefit-inner"><span><BookOpen size={20} /> Languages that connect</span><span><Laptop size={20} /> Skills for everyday life</span><span><Heart size={20} /> A supportive learning approach</span><span><Sparkles size={20} /> A fresh start for everyone</span></div></div>

        <section className="courses-section container section" id="courses" aria-labelledby="courses-title">
          <div className="section-heading"><div><span className="eyebrow">FIND YOUR NEXT STEP</span><h2 id="courses-title">Three paths. Endless possibilities.</h2></div><p>Whether you’re reconnecting with your roots or opening<br className="desktop-break" /> a new door, there’s a place to begin.</p></div>
          <div className="course-grid">{courses.map(course => <article className={`course-card ${course.style}`} key={course.id}>
            <div className="course-art"><span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" />{course.id === "computer" ? <div className="computer-illustration"><Laptop size={116} strokeWidth={1} /><span><CheckCheck size={23} /></span></div> : <span className="course-symbol">{course.symbol}</span>}<span className="art-label">{course.id === "geez" ? "A LANGUAGE. A LEGACY." : course.id === "english" ? "YOUR VOICE, WITHOUT LIMITS." : "CONFIDENCE, ONE CLICK AT A TIME."}</span><span className="art-corner"><course.icon size={20} /></span></div>
            <div className="course-body"><span className="course-category">{course.label}</span><h3>{course.title}</h3><p className="course-subtitle">{course.subtitle}</p><p className="course-description">{course.description}</p><div className="course-bottom"><span><span className="level-dot" /> Beginner friendly</span><button className="course-link" onClick={() => setSelectedCourse(course)} aria-label={`Explore ${course.title}`}>Explore course <ArrowUpRight size={17} /></button></div></div>
          </article>)}</div>
          <div className="compare-prompt"><p>Not sure which path to take?</p><button className="text-link" onClick={() => setComparisonOpen(true)}>Compare all courses <ArrowRight size={18} /></button></div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title"><div className="container about-grid"><div className="about-intro"><span className="eyebrow">MORE THAN A CLASSROOM</span><h2 id="about-title">Learning feels better<br />when you <em>belong.</em></h2><p>Selam means peace. And that’s how we believe learning should feel — welcoming, encouraging, and full of possibility.</p><p>We bring language, heritage, and practical skills together to help you take your next step with confidence.</p><a className="text-link" href="#journey">A simple way to get started <ArrowRight size={18} /></a></div><div className="value-grid"><div className="value"><span><Heart /></span><h3>People first</h3><p>A friendly approach that makes room for questions, practice, and progress.</p></div><div className="value"><span><Leaf /></span><h3>Start where you are</h3><p>Build from the basics. You don’t have to know it all to begin.</p></div><div className="value"><span><Globe2 /></span><h3>Rooted & forward-looking</h3><p>Celebrate a rich heritage while developing skills for the world today.</p></div><div className="value"><span><CheckCheck /></span><h3>Learning for real life</h3><p>Useful knowledge you can carry into your everyday conversations and tasks.</p></div></div></div></section>

        <section className="journey-section container section" id="journey" aria-labelledby="journey-title"><div className="center-heading"><span className="eyebrow">YOUR JOURNEY, MADE SIMPLE</span><h2 id="journey-title">A new beginning doesn’t have to be complicated.</h2></div><div className="steps"><div><span className="step-number">01</span><h3>Find what inspires you</h3><p>Explore our three courses and choose the skill you’d like to develop.</p></div><div><span className="step-number">02</span><h3>Get to know your course</h3><p>See what you’ll learn and how it connects with your personal goals.</p></div><div><span className="step-number">03</span><h3>Plan your next step</h3><p>Look out for confirmed class schedules, fees, and registration details.</p></div></div></section>

        <section className="faq-section container" id="faq" aria-labelledby="faq-title"><div><span className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</span><h2 id="faq-title">Good questions.<br />Simple answers.</h2><p>A little clarity before you take your next step.</p></div><div className="faq-list">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}<ChevronDown size={19} /></summary><p>{faq.answer}</p></details>)}</div></section>

        <VisitSection />
        <section className="closing container"><div className="closing-pattern" aria-hidden="true">ሀ ለ ሐ<br />መ ሠ ረ</div><span className="eyebrow">THE BEST TIME TO BEGIN IS YOUR OWN.</span><h2>Your next chapter is waiting.</h2><p>A language. A new skill. A little more confidence.<br />Let’s find the right place for you to start.</p><button className="button button-light" onClick={() => setFinderOpen(true)}>Find my course <ArrowUpRight size={18} /></button><Leaf className="closing-leaf" size={130} strokeWidth={0.6} aria-hidden="true" /></section>
      </main>

      <footer className="container site-footer"><div className="footer-top"><a className="brand" href="#top" aria-label="Selam Learning home"><span className="brand-icon"><BookOpen size={25} strokeWidth={1.6} /></span><span>selam<span className="brand-sub">LEARNING</span></span></a><p>Rooted in heritage. Ready for tomorrow.</p><nav aria-label="Footer navigation"><a href="#courses">Our courses</a><a href="#about">Why Selam</a><a href="#faq">FAQs</a></nav></div><div className="footer-bottom"><span>© 2026 Selam Learning. All rights reserved.</span><span>Made for curious minds and new beginnings. <Leaf size={13} /></span></div></footer>

      {ready && <span className="sr-only" data-testid="website-ready">Website ready</span>}
      <Dialog open={finderOpen} onOpenChange={setFinderOpen}><DialogContent className="course-dialog"><span className="dialog-eyebrow"><Sparkles size={18} /> YOUR NEXT CHAPTER</span><DialogTitle className="dialog-title">What would you like to learn?</DialogTitle><DialogDescription>Choose what interests you to explore the course outline. You don’t need any experience to take a look.</DialogDescription><div className="finder-options">{courses.map(course => <button key={course.id} onClick={() => { setFinderOpen(false); setSelectedCourse(course); }}><span className={`finder-icon ${course.style}`}><course.icon size={23} /></span><span><strong>{course.title}</strong><small>{course.subtitle}</small></span><ArrowUpRight size={20} /></button>)}</div></DialogContent></Dialog>
      <Dialog open={selectedCourse !== null} onOpenChange={open => { if (!open) setSelectedCourse(null); }}><DialogContent className="course-dialog">{selectedCourse && <><span className="dialog-eyebrow"><selectedCourse.icon size={20} /> {selectedCourse.label}</span><DialogTitle className="dialog-title">{selectedCourse.title}</DialogTitle><DialogDescription>{selectedCourse.description}</DialogDescription><h4 className="outline-title">Your learning path</h4><ul className="topic-list">{selectedCourse.topics.map(topic => <li key={topic}><Check size={17} />{topic}</li>)}</ul><div className="course-outcome"><strong>A step toward confidence</strong><p>{selectedCourse.outcome}</p></div><p className="schedule-note">Course outline preview. Fees, schedules, locations, and registration details are not yet published.</p><button className="button" onClick={() => { setSelectedCourse(null); setComparisonOpen(true); }}>Compare our courses <ArrowRight size={18} /></button></>}</DialogContent></Dialog>
      <Dialog open={comparisonOpen} onOpenChange={setComparisonOpen}><DialogContent className="course-dialog comparison-dialog"><span className="dialog-eyebrow"><BookOpen size={19} /> FIND YOUR FIT</span><DialogTitle className="dialog-title">Compare our learning paths</DialogTitle><DialogDescription>See the focus, learning topics, and goals together. All three outlines begin with the basics.</DialogDescription><div className="comparison-grid">{courses.map(course => <article className={`comparison-card ${course.style}`} key={course.id}><span className="finder-icon"><course.icon size={23} /></span><h3>{course.title}</h3><p className="comparison-focus">{course.subtitle}</p><h4>What you’ll explore</h4><ul>{course.topics.map(topic => <li key={topic}>{topic}</li>)}</ul><h4>Your next step</h4><p>{course.outcome}</p><button className="button" onClick={() => { setComparisonOpen(false); setSelectedCourse(course); }} aria-label={`View ${course.title} outline`}>View outline <ArrowUpRight size={16} /></button></article>)}</div><p className="schedule-note">These are suggested course outlines. Confirmed fees, schedules, and registration details are still awaiting publication.</p></DialogContent></Dialog>
    </>
  );
}
