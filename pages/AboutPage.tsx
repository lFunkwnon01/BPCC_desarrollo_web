
import React from 'react';
// Added missing Link import from react-router-dom
import { useParams, Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  const { section } = useParams();

  const renderContent = () => {
    switch (section) {
      case 'rol':
        return (
          <div className="space-y-12 animate-fadeIn">
            <h2 className="text-4xl font-serif font-bold text-primary italic">Nuestro Rol Estratégico</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div className="space-y-6">
                  <p className="text-lg text-gray-600 leading-relaxed italic">"Somos el motor del comercio bilateral, facilitando el diálogo entre gobiernos y sector privado."</p>
                  <p className="text-sm text-gray-500">BPCC actúa como un facilitador crítico en la relación Perú-UK, apoyando misiones comerciales, identificando barreras regulatorias y promoviendo la inversión extranjera directa.</p>
               </div>
               <div className="bg-primary/5 p-8 rounded-2xl space-y-4">
                  <h4 className="font-bold text-primary uppercase text-sm tracking-widest">Puntos Clave</h4>
                  <ul className="space-y-3 text-sm text-gray-600">
                     <li className="flex gap-3">● Advocacy gubernamental en ambos mercados.</li>
                     <li className="flex gap-3">● Inteligencia de mercado sectorial.</li>
                     <li className="flex gap-3">● Networking de alta dirección.</li>
                  </ul>
               </div>
            </div>
          </div>
        );
      case 'historia':
        return (
          <div className="space-y-12 animate-fadeIn">
             <h2 className="text-4xl font-serif font-bold text-primary italic">Historia e Impacto</h2>
             <div className="relative border-l-2 border-primary/20 ml-4 space-y-12 pb-12">
                {[
                  { year: '1939', event: 'Fundación de la Cámara en Lima.' },
                  { year: '2013', event: 'Entrada en vigencia del Acuerdo Comercial UE (Perú) - UK.' },
                  { year: '2023', event: 'UK se une al CPTPP con el apoyo de BPCC.' }
                ].map((item, i) => (
                  <div key={i} className="relative pl-10 group">
                     <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-primary group-hover:bg-accent group-hover:border-accent transition-colors"></div>
                     <span className="text-2xl font-serif font-bold text-primary">{item.year}</span>
                     <p className="text-gray-600 mt-2">{item.event}</p>
                  </div>
                ))}
             </div>
          </div>
        );
      default:
        return (
          <div className="text-center py-20 space-y-6">
            <h2 className="text-5xl font-serif font-bold text-primary italic">La Cámara</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">Liderando la relación empresarial bilateral durante más de ocho décadas.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
               <div className="bg-white p-10 shadow-sm border border-gray-100 hover:shadow-xl transition-all">
                  <h3 className="font-serif text-2xl font-bold mb-4">Misión</h3>
                  <p className="text-sm text-gray-500">Fomentar el crecimiento de nuestros socios a través de la excelencia comercial.</p>
               </div>
               <div className="bg-white p-10 shadow-sm border border-gray-100 hover:shadow-xl transition-all">
                  <h3 className="font-serif text-2xl font-bold mb-4">Visión</h3>
                  <p className="text-sm text-gray-500">Ser el referente indiscutible del éxito empresarial bilateral en la región.</p>
               </div>
               <div className="bg-white p-10 shadow-sm border border-gray-100 hover:shadow-xl transition-all">
                  <h3 className="font-serif text-2xl font-bold mb-4">Valores</h3>
                  <p className="text-sm text-gray-500">Integridad, Transparencia y Colaboración de clase mundial.</p>
               </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-10">
        <header className="mb-16 border-b border-gray-100 pb-12 flex flex-col md:flex-row justify-between items-end gap-6">
           <div>
              <span className="text-[10px] font-bold text-accent uppercase tracking-[0.3em]">Institucional</span>
              <h1 className="text-5xl font-serif font-bold text-primary mt-2">Sobre BPCC</h1>
           </div>
           <nav className="flex gap-6 text-[10px] font-bold tracking-widest uppercase text-gray-400">
              <Link to="/nosotros/rol" className={`hover:text-primary ${section === 'rol' ? 'text-primary' : ''}`}>Nuestro Rol</Link>
              <Link to="/nosotros/historia" className={`hover:text-primary ${section === 'historia' ? 'text-primary' : ''}`}>Historia</Link>
              <Link to="/nosotros/directorio" className="hover:text-primary">Directorio</Link>
              <Link to="/nosotros/equipo" className="hover:text-primary">Equipo</Link>
           </nav>
        </header>
        {renderContent()}
      </div>
    </div>
  );
};

export default AboutPage;
