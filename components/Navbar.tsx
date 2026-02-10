
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleMouseEnter = (dropdown: string) => {
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-sm">
            <svg className="w-6 h-6" fill="white" viewBox="0 0 48 48"><path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"></path></svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-bold text-primary tracking-tight">BritCham</span>
            <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">Peru</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <Link to="/" className="px-4 py-2 text-[11px] font-bold text-gray-800 hover:text-accent tracking-widest uppercase transition-colors">HOME</Link>

          {/* NOSOTROS Dropdown */}
          <div
            className="relative h-20 flex items-center px-4 cursor-pointer"
            onMouseEnter={() => handleMouseEnter('nosotros')}
            onMouseLeave={handleMouseLeave}
          >
            <span className="text-[11px] font-bold text-gray-800 hover:text-primary tracking-widest uppercase flex items-center gap-1 transition-colors">
              NOSOTROS <svg className="w-3 h-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path></svg>
            </span>
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full w-96 bg-white shadow-2xl border-t-4 border-primary p-6 rounded-b-2xl transition-all duration-200 ${activeDropdown === 'nosotros' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                }`}
            >
              <div className="space-y-2">
                <Link to="/nosotros/rol" className="group flex items-center gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors">Nuestro Rol</div>
                    <div className="text-xs text-gray-500">Misión y visión institucional</div>
                  </div>
                </Link>
                <Link to="/nosotros/historia" className="group flex items-center gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors">Historia e Impacto</div>
                    <div className="text-xs text-gray-500">80+ años conectando mercados</div>
                  </div>
                </Link>
                <Link to="/nosotros/directorio" className="group flex items-center gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors">Directorio</div>
                    <div className="text-xs text-gray-500">Liderazgo y gobernanza</div>
                  </div>
                </Link>
                <Link to="/nosotros/equipo" className="group flex items-center gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors">Equipo y Contacto</div>
                    <div className="text-xs text-gray-500">Conozca a nuestro equipo</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* INVESTIGACIÓN Dropdown */}
          <div
            className="relative h-20 flex items-center px-4 cursor-pointer"
            onMouseEnter={() => handleMouseEnter('investigacion')}
            onMouseLeave={handleMouseLeave}
          >
            <span className="text-[11px] font-bold text-gray-800 hover:text-primary tracking-widest uppercase flex items-center gap-1 transition-colors">
              INVESTIGACIÓN <svg className="w-3 h-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path></svg>
            </span>
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full w-[750px] bg-white shadow-2xl border-t-4 border-primary p-8 grid grid-cols-2 gap-8 rounded-b-2xl transition-all duration-200 ${activeDropdown === 'investigacion' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                }`}
            >
              <div>
                <h4 className="font-serif text-base font-bold text-primary mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                  Publicaciones
                </h4>
                <div className="space-y-3">
                  <Link to="/investigacion/economic-report" className="group flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors mb-1">Economic Report</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Análisis macroeconómico semanal del comercio bilateral</div>
                    </div>
                  </Link>
                  <Link to="/investigacion/opportunities" className="group flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-lg flex items-center justify-center text-accent shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors mb-1">Revista Opportunities</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Sectores estratégicos y casos de éxito empresarial</div>
                    </div>
                  </Link>
                </div>
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-primary mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path></svg>
                  Comercio & Datos
                </h4>
                <div className="space-y-3">
                  <Link to="/investigacion/comercio-bilateral" className="group flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors mb-1">Relaciones Bilaterales</div>
                      <div className="text-xs text-gray-500 leading-relaxed">TLC Perú-UK y acuerdos comerciales vigentes</div>
                    </div>
                  </Link>
                  <Link to="/investigacion/estadisticas" className="group flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-lg flex items-center justify-center text-accent shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors mb-1">Estadísticas (Data Hub)</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Dashboards interactivos con datos en tiempo real</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* SERVICIOS Dropdown */}
          <div
            className="relative h-20 flex items-center px-4 cursor-pointer"
            onMouseEnter={() => handleMouseEnter('servicios')}
            onMouseLeave={handleMouseLeave}
          >
            <span className="text-[11px] font-bold text-gray-800 hover:text-primary tracking-widest uppercase flex items-center gap-1 transition-colors">
              SERVICIOS <svg className="w-3 h-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path></svg>
            </span>
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full w-[420px] bg-white shadow-2xl border-t-4 border-primary p-6 rounded-b-2xl transition-all duration-200 ${activeDropdown === 'servicios' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                }`}
            >
              <div className="space-y-2">
                <Link to="/servicios" className="group flex items-center gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    📊
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors">Estudio de Mercado</div>
                    <div className="text-xs text-gray-500">Análisis estratégico bilateral</div>
                  </div>
                </Link>
                <Link to="/servicios" className="group flex items-center gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    📅
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors">Organización de Eventos</div>
                    <div className="text-xs text-gray-500">Networking de alto nivel</div>
                  </div>
                </Link>
                <Link to="/servicios" className="group flex items-center gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    🚢
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors">Comercio Exterior</div>
                    <div className="text-xs text-gray-500">Asesoría aduanera y TLC</div>
                  </div>
                </Link>
                <Link to="/servicios" className="group flex items-center gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    ⚖️
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors">Asesoría Regulatoria</div>
                    <div className="text-xs text-gray-500">Cumplimiento normativo</div>
                  </div>
                </Link>
                <Link to="/servicios" className="group flex items-center gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    🤝
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors">Networking Empresarial</div>
                    <div className="text-xs text-gray-500">Conexiones estratégicas</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          <Link to="/noticias" className="px-4 py-2 text-[11px] font-bold text-gray-800 hover:text-accent tracking-widest uppercase transition-colors">NOTICIAS & EVENTOS</Link>
          <Link to="/socios" className="px-4 py-2 text-[11px] font-bold text-gray-800 hover:text-accent tracking-widest uppercase transition-colors">SOCIOS</Link>
        </nav>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 border-r pr-6 border-gray-100">
            <button className="text-[10px] font-bold text-primary">ES</button>
            <span className="text-gray-300">|</span>
            <button className="text-[10px] font-bold text-gray-400 hover:text-primary">EN</button>
          </div>
          <Link to="/membresia" className="bg-accent text-white px-5 py-2.5 rounded-sm text-[11px] font-bold tracking-widest hover:brightness-110 transition-all shadow-lg shadow-accent/20 uppercase">
            ÚNETE AHORA
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
