import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Users, QrCode, Mail, Lock, Sparkles, Send,
  LayoutDashboard, ShoppingBag, CreditCard, Settings,
  Database, Palette, Cpu, Github, Linkedin,
  Download, Apple, PlayCircle, Store, ShieldCheck
} from 'lucide-react';

// Imports images (Gardez vos chemins actuels)
import image1 from '../assets/images/uzisha.png'; // Utilisez votre nouveau logo
import image2 from '../assets/images/Gemini_Generated_Image_g4de53g4de53g4de(1).png';
import image3 from '../assets/images/Gemini_Generated_Image_g4de53g4de53g4de(2).png';
import imge4 from '../assets/images/WhatsApp Image 2024-09-26 at 14.27.20_669c8b52.jpg';

const FadeInWhenVisible = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const FeatureCard = ({ icon: Icon, title, desc, color }) => (
  <div className="bg-white/5 border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition-all group overflow-hidden relative">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg ${color}`}>
      <Icon size={24} className="text-white" />
    </div>
    <h3 className="text-xl font-black mb-3 group-hover:text-cyan-400 transition-colors uppercase italic tracking-tighter">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed italic">{desc}</p>
    <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon size={120} />
    </div>
  </div>
);

export default function UzishaDemoPage() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#02020a] text-white font-sans selection:bg-cyan-500 selection:text-white">

      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-cyan-500 origin-left z-[100]" style={{ scaleX }} />

      {/* --- HEADER FIXE --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-md py-4 border-b border-white/10" : "bg-transparent py-8"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src={image1} className="w-10 h-10 object-contain" alt="Logo" />
            <span className="font-black italic tracking-tighter text-2xl hidden md:block uppercase">UZISHA</span>
          </div>

          <div className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <button onClick={() => scrollTo('features')} className="hover:text-white transition-colors">Services</button>
            <button onClick={() => scrollTo('security')} className="hover:text-white transition-colors">Trust</button>
            <button onClick={() => scrollTo('download')} className="hover:text-white transition-colors">App</button>
            <button onClick={() => scrollTo('profile')} className="px-5 py-2 bg-white text-black rounded-full hover:bg-cyan-500 hover:text-white transition-all">Founder</button>
          </div>
        </div>
      </nav>

      {/* --- 1. HERO SECTION --- */}
      <header className="relative pt-48 pb-10 px-6 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-cyan-600/10 blur-[120px] -z-10" />

        <FadeInWhenVisible>
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-4 py-2 rounded-full mb-8">
            <ShieldCheck size={14} className="text-cyan-400" />
            <span className="text-[10px] font-black tracking-[0.3em] text-cyan-400 uppercase italic">Digital Marketplace 2026</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter uppercase italic leading-none">
            Uzisha<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400">
              Ecosystem
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-16 italic leading-relaxed">
            La nouvelle référence du commerce et de l'immobilier digital.
            Une infrastructure <span className="text-white font-bold">Supabase Realtime</span> fusionnée à une expérience <span className="text-white font-bold">Premium Mobile</span>.
          </p>
        </FadeInWhenVisible>
      </header>

      {/* --- 2. DOWNLOAD SECTION --- */}
      <section id="download" className="py-10 px-6">
        <FadeInWhenVisible>
          <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-12 backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-600/20 blur-[80px] group-hover:bg-cyan-600/40 transition-colors" />

            <div className="relative z-10 text-center space-y-8">
              <h2 className="text-3xl font-black uppercase italic tracking-widest">Rejoignez l'élite</h2>
              <div className="flex flex-wrap justify-center gap-4 md:gap-8">

                <a href="#playstore" className="flex items-center gap-4 bg-white/10 hover:bg-white text-white hover:text-black px-8 py-4 rounded-2xl transition-all duration-500 border border-white/10 hover:scale-105 group/btn">
                  <PlayCircle size={32} className="group-hover/btn:scale-110 transition-transform" />
                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase opacity-60">Get it on</p>
                    <p className="text-lg font-black uppercase italic leading-none">Play Store</p>
                  </div>
                </a>

                <a href="#appstore" className="flex items-center gap-4 bg-white/10 hover:bg-white text-white hover:text-black px-8 py-4 rounded-2xl transition-all duration-500 border border-white/10 hover:scale-105 group/btn">
                  <Apple size={32} className="group-hover/btn:scale-110 transition-transform" />
                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase opacity-60">Download on</p>
                    <p className="text-lg font-black uppercase italic leading-none">App Store</p>
                  </div>
                </a>

                <a href="https://drive.usercontent.google.com/download?id=1DWxP6edfwQr09SDiMpYtPyfZdVaNcec-&export=download" 
                   className="flex items-center gap-4 bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-2xl transition-all duration-500 hover:scale-105 shadow-xl shadow-cyan-500/20 group/btn">
                  <Download size={32} className="group-hover/btn:bounce transition-transform" />
                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase opacity-80">Lien Direct</p>
                    <p className="text-lg font-black uppercase italic leading-none">APK Uzisha</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </FadeInWhenVisible>
      </section>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto px-6 space-y-48 mt-48">
        
        <section id="security">
          <FadeInWhenVisible>
            <div className="grid lg:grid-cols-2 gap-20 items-center italic">
              <div className="space-y-8 order-2 lg:order-1">
                <div className="bg-cyan-600/20 w-fit p-4 rounded-2xl text-cyan-400"><Lock size={32} /></div>
                <h2 className="text-4xl font-black italic uppercase tracking-tighter">01. Transactions Sécurisées</h2>
                <div className="space-y-4">
                  <div className="flex gap-4 p-6 rounded-3xl bg-white/5 border border-white/10 items-start italic">
                    <ShieldCheck className="text-cyan-400 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg uppercase italic">Smart Verification</h4>
                      <p className="text-gray-500 text-sm">Contrôles d'identité automatisés via Supabase Edge Functions.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <img src={image2} className="relative rounded-[3rem] border border-white/10 shadow-2xl" alt="Security" />
              </div>
            </div>
          </FadeInWhenVisible>
        </section>

        <section>
          <FadeInWhenVisible>
            <div className="grid lg:grid-cols-2 gap-20 items-center italic">
              <img src={image3} className="rounded-[2.5rem] border border-white/10 shadow-2xl" alt="Dashboard" />
              <div className="space-y-8 italic">
                <h2 className="text-4xl font-black italic uppercase tracking-tighter">02. Dashboard Business</h2>
                <p className="text-gray-400 leading-relaxed italic">
                  Gérez vos boutiques et vos annonces immobilières avec une précision chirurgicale. Analyse des ventes et financiers en temps réel.
                </p>
              </div>
            </div>
          </FadeInWhenVisible>
        </section>

        <section id="features" className="space-y-16 italic pb-20">
          <FadeInWhenVisible>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 italic">
              <FeatureCard icon={Store} title="Boutique Pro" desc="Vendez vos produits dans un espace premium." color="bg-cyan-600" />
              <FeatureCard icon={QrCode} title="Quick Connect" desc="Lien direct QR Code vers vos boutiques." color="bg-blue-600" />
              <FeatureCard icon={Users} title="CRM Client" desc="Messagerie intégrée et gestion client." color="bg-indigo-600" />
              <FeatureCard icon={ShoppingBag} title="Immobilier" desc="Catalogue  et visites virtuelles." color="bg-emerald-600" />
              <FeatureCard icon={CreditCard} title="Wallet" desc="Gestion sécurisée de vos revenus." color="bg-pink-600" />
              <FeatureCard icon={Settings} title="Uzisha Cloud" desc="Contrôle total de votre présence digitale." color="bg-orange-600" />
            </div>
          </FadeInWhenVisible>
        </section>
      </main>

      {/* --- FOOTER IDENTITÉ --- */}
      <footer id="profile" className="mt-60 border-t border-white/10 bg-[#050510] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 opacity-30" />

        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5 space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-600 p-1">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                    <img src={imge4} alt="Profile" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-black uppercase italic tracking-tighter">SHERIA GACHABA JASON</h3>
                  <p className="text-cyan-500 font-bold text-xs uppercase tracking-widest italic">Uzisha Founder & CTO</p>
                </div>
              </div>
              <p className="text-gray-400 italic leading-relaxed">
                Architecte de solutions numériques haute performance. Uzisha est l'aboutissement de 5 ans d'expertise en Software Engineering et Design.
              </p>
              <div className="flex gap-4">
                <button className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all"><Linkedin size={20} /></button>
                <button className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all"><Github size={20} /></button>
                <button className="flex items-center gap-2 px-6 py-3 bg-cyan-600 rounded-full font-black italic text-[10px] uppercase tracking-widest hover:bg-cyan-700 transition-all">
                  GET IN TOUCH <Send size={14} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8 italic">
              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 italic">Uzisha Tech Stack</h4>
                <div className="space-y-4">
                  <div className="flex gap-4 italic"><Cpu className="text-cyan-500" size={20} /> <div><p className="font-bold text-sm italic">Core Engine</p><p className="text-xs text-gray-500 italic">React Native, Expo, Supabase</p></div></div>
                  <div className="flex gap-4 italic"><Database className="text-blue-500" size={20} /> <div><p className="font-bold text-sm italic">Infrastructure</p><p className="text-xs text-gray-500 italic">PostgreSQL, Realtime, Auth</p></div></div>
                  <div className="flex gap-4 italic"><Palette className="text-emerald-500" size={20} /> <div><p className="font-bold text-sm italic">Experience</p><p className="text-xs text-gray-500 italic">Framer Motion, Tailwind, UX</p></div></div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl italic">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 mb-4">Uzisha Stats</h4>
                <ul className="space-y-4 text-sm font-bold italic">
                  <li className="flex justify-between uppercase"><span>Performance</span> <span className="text-cyan-500">99.9%</span></li>
                  <li className="flex justify-between uppercase"><span>Uptime</span> <span className="text-cyan-500">24/7</span></li>
                  <li className="flex justify-between uppercase"><span>Ecosystem</span> <span className="text-cyan-500">Connected</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 italic">
            <p className="text-[10px] font-black tracking-[0.8em] uppercase text-gray-600">UZISHA DIGITAL • 2026</p>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-500">
              Forged with Innovation <Sparkles size={12} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}