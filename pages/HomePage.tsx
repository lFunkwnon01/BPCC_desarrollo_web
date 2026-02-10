
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_NEWS, MOCK_EVENTS, MOCK_PARTNERS, MOCK_MEMBERSHIPS } from '../mockData';
import CurrencyWidget from '../components/CurrencyWidget';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Únete a la red empresarial BPCC",
      desc: "Connect with the most influential business network in Peru and the UK.",
      cta: "SER SOCIO / JOIN NOW",
      img: "https://picsum.photos/seed/biz1/1920/1080",
      link: "/membresia"
    },
    {
      title: "Próximo Business After Hours",
      desc: "Networking de alto nivel en la Residencia del Embajador Británico.",
      cta: "REGISTRARSE / REGISTER",
      img: "https://picsum.photos/seed/residence/1920/1080",
      link: "/noticias-eventos/calendario"
    },
    {
      title: "Economic Report Q4",
      desc: "Análisis exclusivo del crecimiento regional y proyecciones 2024.",
      cta: "LEER REPORTE / READ NOW",
      img: "https://picsum.photos/seed/stats/1920/1080",
      link: "/investigacion/economic-report"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((s) => (s + 1) % slides.length), 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Slide Deck */}
      <section className="relative h-[85vh] bg-navy-900 overflow-hidden">
        {slides.map((slide, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-1000 flex flex-col items-center justify-center text-center px-6 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 opacity-30">
              <img className="w-full h-full object-cover" src={slide.img} alt={slide.title} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
            <div className="relative z-10 max-w-5xl space-y-6">
              <span className="inline-block px-4 py-1 border border-white/20 text-white text-[11px] font-bold uppercase tracking-[0.4em] backdrop-blur-sm">BritCham Peru Hub</span>
              <h1 className="font-serif text-5xl md:text-8xl text-white font-bold leading-none italic">{slide.title}</h1>
              <p className="text-white/80 text-xl md:text-2xl font-light max-w-2xl mx-auto">{slide.desc}</p>
              <div className="pt-8">
                <Link to={slide.link} className="bg-accent text-white px-12 py-5 rounded-sm font-bold text-xs tracking-widest hover:brightness-110 transition-all shadow-2xl inline-block uppercase">
                  {slide.cta}
                </Link>
              </div>
            </div>
          </div>
        ))}
        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-20">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrentSlide(i)} className={`w-12 h-1 ${i === currentSlide ? 'bg-white' : 'bg-white/20'} transition-all`}></button>
          ))}
        </div>
      </section>

      {/* Impact & KPIs Section */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-center">
            <div className="md:col-span-1 space-y-2">
              <h2 className="font-serif text-3xl font-bold text-primary italic leading-tight">Impacto<br />BritCham</h2>
              <div className="w-12 h-1 bg-accent"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-5xl font-bold text-primary">350+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">Socios Corporativos</span>
            </div>
            <div className="flex flex-col">
              <span className="text-5xl font-bold text-primary">1,200+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">Representantes de Red</span>
            </div>
            <div className="flex flex-col">
              <span className="text-5xl font-bold text-primary">80+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">Eventos Anuales</span>
            </div>
          </div>
        </div>
      </section>

      {/* Currency Exchange Widget */}
      <CurrencyWidget />

      {/* Opportunities (Corporate Focus) */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <span className="text-accent font-bold text-[11px] uppercase tracking-widest">Business Opportunities</span>
            <h2 className="text-5xl font-serif font-bold text-primary italic leading-tight">Conectando Excelencia Británica con Ambición Peruana</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Nuestra misión es actuar como el puente definitivo para empresas que buscan expandir sus horizontes entre el Perú y el Reino Unido, ofreciendo inteligencia comercial y networking estratégico.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded shadow-sm border-l-4 border-primary">
                <h4 className="font-bold text-sm text-primary uppercase mb-2">Empresas UK</h4>
                <p className="text-xs text-gray-500">Apoyo integral para encontrar distribuidores y agentes estratégicos en Perú.</p>
              </div>
              <div className="bg-white p-6 rounded shadow-sm border-l-4 border-accent">
                <h4 className="font-bold text-sm text-accent uppercase mb-2">Empresas Peru</h4>
                <p className="text-xs text-gray-500">Misiones comerciales y acceso directo al mercado del Reino Unido.</p>
              </div>
            </div>
            <button className="bg-primary text-white px-10 py-4 rounded font-bold text-xs tracking-widest uppercase hover:bg-navy-800 transition-all shadow-xl">CONTACTAR AHORA</button>
          </div>
          <div className="relative">
            <div className="aspect-square bg-navy-900 rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/seed/bridge/800/800" className="w-full h-full object-cover opacity-80" alt="Bridge" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 hidden md:block">
              <p className="font-serif text-2xl font-bold text-primary italic">"Connecting markets for 80+ years"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Benefits Showcase */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-10">
          <div className="text-center mb-16">
            <span className="text-accent font-bold text-[11px] uppercase tracking-widest">Ser Socio / Become a Member</span>
            <h2 className="text-5xl font-serif font-bold text-primary italic leading-tight mt-4">Beneficios de Membresía</h2>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">Únase a la red empresarial más influyente que conecta al Reino Unido y el Perú</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MOCK_MEMBERSHIPS.map((tier, index) => (
              <div
                key={tier.id}
                className={`rounded-2xl p-8 border-2 transition-all duration-300 hover:shadow-2xl ${tier.highlighted
                    ? 'bg-primary text-white border-primary scale-105 shadow-2xl'
                    : 'bg-white border-gray-200 hover:border-primary/30'
                  }`}
              >
                {tier.highlighted && (
                  <div className="bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-widest">
                    Recomendado
                  </div>
                )}
                <h3 className={`text-2xl font-serif font-bold mb-2 ${tier.highlighted ? 'text-white' : 'text-primary'}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-6 ${tier.highlighted ? 'text-white/80' : 'text-gray-500'}`}>
                  {tier.tagline}
                </p>
                <div className={`text-4xl font-bold mb-8 ${tier.highlighted ? 'text-white' : 'text-primary'}`}>
                  ${tier.price}
                  <span className={`text-sm font-normal ml-2 ${tier.highlighted ? 'text-white/60' : 'text-gray-400'}`}>
                    / {tier.billingPeriod === 'annual' ? 'año' : 'mes'}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.slice(0, 5).map((feature, i) => (
                    <li key={i} className={`flex items-start gap-2 text-sm ${tier.highlighted ? 'text-white/90' : 'text-gray-600'}`}>
                      <span className={tier.highlighted ? 'text-white' : 'text-primary'}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/membresia"
                  className={`block w-full py-4 rounded-lg font-bold text-xs uppercase tracking-widest text-center transition-all ${tier.highlighted
                      ? 'bg-accent text-white hover:brightness-110 shadow-lg'
                      : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                    }`}
                >
                  {tier.ctaText}
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/membresia"
              className="inline-block text-primary font-bold text-sm hover:text-accent transition-colors underline"
            >
              Ver comparativa completa de beneficios →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Editorial (News & Events) */}
      <section className="py-24 max-w-7xl mx-auto px-10">
        <div className="flex items-end justify-between border-b pb-8 mb-12">
          <h2 className="text-4xl font-serif font-bold italic text-primary">Inteligencia y Actualidad</h2>
          <Link to="/noticias" className="text-primary font-bold text-xs tracking-widest uppercase hover:text-accent transition-colors">VER TODO / VIEW ALL</Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Primary Featured News */}
          <div className="lg:col-span-8 group cursor-pointer">
            {MOCK_NEWS.filter(n => n.isExclusive).slice(0, 1).map(news => (
              <div key={news.id} className="space-y-6">
                <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl relative">
                  <img src={news.imageUrl} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt={news.title} />
                  <div className="absolute top-6 left-6 bg-accent text-white text-[10px] font-bold px-4 py-1.5 rounded-sm uppercase tracking-widest">EXCLUSIVO</div>
                </div>
                <div className="space-y-2">
                  <span className="text-primary font-bold text-xs uppercase tracking-[0.2em]">{news.category}</span>
                  <h3 className="text-4xl font-serif font-bold group-hover:text-primary transition-colors leading-tight italic">{news.title}</h3>
                  <p className="text-gray-500 text-lg line-clamp-2 leading-relaxed">{news.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Sidebar: Upcoming Events */}
          <div className="lg:col-span-4 space-y-10">
            <h4 className="font-serif text-xl font-bold text-primary border-b border-gray-100 pb-4">Próximos Eventos</h4>
            <div className="space-y-8">
              {MOCK_EVENTS.map(event => (
                <div key={event.id} className="flex gap-6 group cursor-pointer">
                  <div className="flex flex-col items-center justify-center w-14 h-14 bg-primary/5 rounded border-l-2 border-primary text-primary shrink-0">
                    <span className="text-xl font-bold leading-none">{event.day}</span>
                    <span className="text-[9px] font-bold uppercase">{event.month}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-bold uppercase text-gray-400 tracking-widest">{event.type}</span>
                    <h5 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors">{event.title}</h5>
                    <span className="text-[11px] text-gray-400">{event.location}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-4 border-2 border-primary text-primary font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-all">CALENDARIO COMPLETO</button>
          </div>
        </div>
      </section>

      {/* Partners Highlight (Premium Plus) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-10">
          <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-12">Socios Premium Plus</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-700">
            {MOCK_PARTNERS.map(partner => (
              <img key={partner.id} src={partner.logoUrl} className="h-10 md:h-14 w-auto object-contain" alt={partner.name} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
