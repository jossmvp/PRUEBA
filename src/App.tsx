/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Utensils, 
  MapPin, 
  Phone, 
  Facebook, 
  Truck, 
  Clock, 
  ChevronRight, 
  Star,
  ExternalLink,
  ChefHat
} from "lucide-react";
import { useState } from "react";

// @ts-ignore
import tacoCarnitasImage from "./assets/images/regenerated_image_1779288329564.jpg";
// @ts-ignore
import tacoAlPastorImage from "./assets/images/regenerated_image_1779290342359.jpg";
// @ts-ignore
import tacoBistecImage from "./assets/images/regenerated_image_1779290341762.jpg";
// @ts-ignore
import tacoLonganizaImage from "./assets/images/regenerated_image_1779288986239.webp";
// @ts-ignore
import tortaCarnitasImageLocal from "./assets/images/regenerated_image_1779287653566.jpg";
// @ts-ignore
import tortaLonganizaImageLocal from "./assets/images/regenerated_image_1779287654659.jpg";

// --- Constants & Data ---

const COLORS = {
  primary: "#FF6321", // Vibrant Orange
  secondary: "#0F1115", // Deep Charcoal
  accent: "#FFD700", // Gold
  light: "#F8F8F8",
};

const MENU = {
  tacos: [
    { id: 1, name: "Carnitas", price: 16, image: tacoCarnitasImage },
    { id: 2, name: "Al Pastor", price: 16, image: tacoAlPastorImage },
    { id: 3, name: "Bistec", price: 16, image: tacoBistecImage },
    { id: 4, name: "Longaniza", price: 16, image: tacoLonganizaImage },
  ],
  tortas: [
    { id: 5, name: "Carnitas", price: 35, image: tortaCarnitasImageLocal },
    { id: 6, name: "Al Pastor", price: 35, image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=600" },
    { id: 7, name: "Bistec", price: 35, image: "https://images.unsplash.com/photo-1628102476597-831995567a14?auto=format&fit=crop&q=80&w=600" },
    { id: 8, name: "Longaniza", price: 35, image: tortaLonganizaImageLocal },
  ],
  asados: [
    { id: 9, name: "Pollo Entero", price: 170, desc: "Acompañado de guarniciones", image: "https://images.unsplash.com/photo-1606728035253-49df89693f1b?auto=format&fit=crop&q=80&w=600" },
    { id: 10, name: "Medio Pollo", price: 90, desc: "Acompañado de guarniciones", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&q=80&w=600" },
    { id: 11, name: "Costilla (kg)", price: 250, desc: "Desde $50", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600" },
    { id: 12, name: "Carnitas (kg)", price: 230, desc: "Desde $50", image: "https://images.unsplash.com/photo-1534080564670-3bc8210b372a?auto=format&fit=crop&q=80&w=600" },
    { id: 13, name: "Longaniza (kg)", price: 180, desc: "Desde $50", image: "https://images.unsplash.com/photo-1623855244183-52fd8d3ce2f7?auto=format&fit=crop&q=80&w=600" },
  ]
};

const DELIVERY_ZONES = [
  "Mahuixtlán", "El Grande", "Las Lomas", "Puerto Rico", "San Juan", "Puente Seco", "Coatepec"
];

// --- Components ---

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold tracking-tighter text-secondary mb-2 uppercase"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-primary font-medium tracking-widest uppercase text-xs"
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-20 h-1.5 bg-primary mx-auto mt-4" />
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState("tacos");

  const WHATSAPP_LINK = "https://wa.me/2283423290";
  const FACEBOOK_LINK = "https://www.facebook.com/profile.php?id=100083161304533"; // Placeholder or direct search
  const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/1XNV8aeizF6Vt27g9";

  return (
    <div className="min-h-screen bg-light font-sans selection:bg-primary selection:text-white">
      {/* --- Navigation --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl skew-x-[-12deg]">
              P
            </div>
            <span className="font-black text-2xl tracking-tighter text-secondary italic uppercase">
              Chilangos
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-secondary">
            <a href="#inicio" className="hover:text-primary transition-colors">Inicio</a>
            <a href="#menu" className="hover:text-primary transition-colors">Menú</a>
            <a href="#ubicacion" className="hover:text-primary transition-colors">Donde estamos</a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-primary text-white rounded-full hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-primary/20"
            >
              Pedir Ahora
            </a>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section id="inicio" className="relative h-screen flex items-center overflow-hidden bg-secondary">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&q=80&w=2000"
            alt="Pollo Asado Hero"
            className="w-full h-full object-cover opacity-40 scale-110 motion-safe:animate-[pulse_10s_ease-in-out_infinite]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 text-primary mb-6">
              <Star className="fill-primary" size={20} />
              <span className="uppercase tracking-[0.3em] font-black text-sm">Auténtico Sabor Chilango</span>
            </div>
            
            <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter uppercase mb-8 italic">
              El Mejor <br />
              <span className="text-primary italic">Pollo</span> Asado
            </h1>
            
            <p className="text-gray-300 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
              Tradición en cada bocado. Tacos, tortas y parrilladas preparadas con el alma de Veracruz. Para llevar o a domicilio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={WHATSAPP_LINK}
                className="group flex items-center justify-center gap-3 px-10 py-5 bg-primary text-white font-black uppercase tracking-widest text-lg rounded-xl hover:bg-orange-600 transition-all shadow-2xl shadow-primary/30 active:translate-y-1"
              >
                <Phone size={24} />
                Ordena por WhatsApp
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#menu"
                className="flex items-center justify-center gap-3 px-10 py-5 border-2 border-white/20 text-white font-black uppercase tracking-widest text-lg rounded-xl hover:bg-white/10 transition-all"
              >
                Ver Menú
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating Badges */}
        <div className="absolute bottom-12 right-12 hidden lg:flex flex-col gap-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-white p-6 rounded-2xl shadow-2xl flex items-center gap-4 border-l-8 border-primary"
          >
            <div className="bg-primary/10 p-3 rounded-full text-primary">
              <Truck size={32} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">A domicilio</p>
              <p className="font-black text-secondary text-lg leading-tight uppercase tracking-tight">Zona Coatepec</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Menu Section --- */}
      <section id="menu" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Nuestro Menú" subtitle="Frescura y Sabor Garantizado" />

          {/* Breadcrumbs (Miga de pan) */}
          <div className="flex justify-center items-center gap-2 mb-6 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
            <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Inicio</span>
            <span>/</span>
            <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>Menú</span>
            <span>/</span>
            <span className="text-primary">{activeTab === "tacos" ? "Tacos" : activeTab === "tortas" ? "Tortas" : "Pollo y Parrilladas"}</span>
          </div>

          {/* Tab Selector */}
          <div className="flex justify-center mb-16 gap-4 flex-wrap">
            {["tacos", "tortas", "asados"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-full font-black uppercase tracking-widest transition-all ${
                  activeTab === tab 
                  ? "bg-primary text-white shadow-xl shadow-primary/20 scale-105" 
                  : "bg-white text-secondary hover:bg-gray-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(MENU as any)[activeTab].map((item: any) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl group hover:shadow-2xl transition-all border border-gray-100 relative overflow-hidden flex flex-col"
              >
                {/* Image Block */}
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-8 relative">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Utensils size={80} />
                  </div>
                  <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center text-primary mb-6">
                    {activeTab === "tacos" ? <ChefHat size={24} /> : activeTab === "tortas" ? <Utensils size={24} /> : <Star size={24} />}
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-secondary mb-2">{item.name}</h3>
                  {item.desc && <p className="text-gray-500 text-sm mb-4">{item.desc}</p>}
                  <div className="flex items-baseline gap-1 mt-auto">
                    <span className="text-3xl font-black text-primary">${item.price}</span>
                    <span className="text-gray-400 text-sm font-bold uppercase tracking-widest">
                      {activeTab === "tacos" ? "/ taco" : activeTab === "tortas" ? "/ torta" : (item.name.includes("kg") ? "" : " / pza")}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Featured Item --- */}
      <section className="bg-primary py-32 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          {/* Pattern overlay */}
          <div className="flex rotate-12 -translate-x-1/4 -translate-y-1/4 whitespace-nowrap text-[15rem] font-black text-white italic select-none">
            POLLOS CHILANGOS POLLOS CHILANGOS
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, rotate: -5 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="aspect-square bg-black rounded-[4rem] overflow-hidden shadow-[30px_30px_0px_0px_rgba(0,0,0,0.15)]"
          >
            <img 
              src="https://images.unsplash.com/photo-1594946291035-5140221b57bb?auto=format&fit=crop&q=80&w=1200"
              alt="Especialidad"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="text-white">
            <h2 className="text-6xl md:text-8xl font-black uppercase italic leading-[0.85] tracking-tighter mb-8">
              Pídelo <br />
              Para <span className="text-black">Llevar</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/20">
                <Clock className="mb-4" />
                <h4 className="font-bold uppercase tracking-widest mb-2 italic">Siempre Calientito</h4>
                <p className="text-white/70 text-sm">Preparamos todo al momento para asegurar la máxima frescura.</p>
              </div>
              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/20">
                <Truck className="mb-4" />
                <h4 className="font-bold uppercase tracking-widest mb-2 italic">Rapidez Total</h4>
                <p className="text-white/70 text-sm">Nuestro equipo de reparto llega volando a tu puerta.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Delivery Zones --- */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-secondary rounded-[3rem] p-12 md:p-24 text-center text-white overflow-hidden relative">
            <SectionTitle title="Servicio a Domicilio" subtitle="Llegamos a todo Mahuixtlán y alrededores" />
            
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto mb-16">
              {DELIVERY_ZONES.map((zone, idx) => (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  key={zone}
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-primary font-bold uppercase tracking-widest text-sm"
                >
                  {zone}
                </motion.span>
              ))}
            </div>

            <div className="inline-flex flex-col items-center">
              <p className="text-gray-400 uppercase tracking-[0.5em] text-xs mb-8">¡Pide tu orden ahora!</p>
              <a 
                href={WHATSAPP_LINK} 
                className="group relative px-12 py-6 bg-primary text-white font-black text-2xl uppercase tracking-tighter rounded-2xl shadow-3xl shadow-primary/40 hover:scale-105 transition-transform"
              >
                228 342 3290
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- Location --- */}
      <section id="ubicacion" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <SectionTitle title="Estamos Aquí" subtitle="Visítanos en Veracruz" />
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="bg-primary p-4 rounded-2xl text-white">
                  <MapPin size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-black uppercase tracking-tight text-secondary">Ubicación</h4>
                  <p className="text-gray-500 leading-relaxed font-medium">
                    San Gabriel, Mahuixtlán, Veracruz.<br />
                    Colonia San Gabriel, MX.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-secondary p-4 rounded-2xl text-white">
                  <Clock size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-black uppercase tracking-tight text-secondary">Horarios</h4>
                  <p className="text-gray-500 leading-relaxed font-medium">
                    Lunes a Domingo<br />
                    Abierto desde temprano hasta agotar existencias.
                  </p>
                </div>
              </div>
            </div>
            
            <a 
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-secondary text-white font-bold uppercase tracking-widest rounded-xl hover:bg-black transition-colors"
            >
              Cómo llegar en Google Maps
              <ExternalLink size={20} />
            </a>
          </div>

          <div className="h-[500px] bg-gray-200 rounded-[3rem] overflow-hidden shadow-2xl relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3744.123456789!2d-96.9!3d19.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI0JzAwLjAiTiA5NsKwNTQnMDAuMCJX!5e0!3m2!1sen!2smx!4v1234567890!5m2!1sen!2smx" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            {/* Visual overlay for nice finish */}
            <div className="absolute inset-0 pointer-events-none border-[12px] border-white/50 rounded-[3rem]" />
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-secondary text-white py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-4xl skew-x-[-12deg]">
              P
            </div>
            <div>
              <h2 className="text-4xl font-black uppercase tracking-[ -0.05em] italic">Pollos Chilangos</h2>
              <p className="text-primary font-bold tracking-[0.2em] text-xs uppercase">El alma de Mahuixtlán</p>
            </div>
          </div>

          <div className="flex gap-6">
            <a 
              href={FACEBOOK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full border-2 border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all scale-110"
            >
              <Facebook fill="currentColor" />
            </a>
            <a 
              href={WHATSAPP_LINK}
              className="w-14 h-14 rounded-full border-2 border-white/20 flex items-center justify-center hover:bg-[#25D366] hover:border-[#25D366] transition-all scale-110"
            >
              <Phone fill="currentColor" />
            </a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs font-bold uppercase tracking-widest">
          <p>© 2024 Pollos Chilangos - Todos los derechos reservados.</p>
          <p>Hecho con sabor Chilango 🇲🇽</p>
        </div>
      </footer>

      {/* Floating WhatsApp for Mobile */}
      <motion.a
        href={WHATSAPP_LINK}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring" }}
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl md:hidden hover:scale-110 active:scale-95 transition-transform"
      >
        <Phone size={28} fill="currentColor" />
      </motion.a>
    </div>
  );
}
