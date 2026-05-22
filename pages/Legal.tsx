import React from 'react';
import { useLocation } from 'react-router-dom';

export const Legal: React.FC = () => {
  const location = useLocation();
  const isPrivacy = location.pathname === '/privacy';
  const title = isPrivacy ? 'Privacybeleid' : 'Algemene Voorwaarden';

  return (
    <div className="min-h-screen bg-surface pt-12 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-10 rounded shadow-sm border border-slate-100">
          <h1 className="text-3xl font-serif font-bold text-primary mb-8 border-b pb-4">{title}</h1>
          
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-600 mb-4">
              <em>Laatst bijgewerkt: {new Date().toLocaleDateString('nl-NL')}</em>
            </p>
            
            <p className="mb-4">
              Dit is een voorbeeldpagina voor de {title.toLowerCase()}. Voor een echte website dient hier de juridisch correcte tekst te staan die voldoet aan de AVG (voor privacy) of het Burgerlijk Wetboek (voor voorwaarden).
            </p>

            <h3 className="text-xl font-bold text-primary mt-6 mb-3">Artikel 1. Definities</h3>
            <p className="mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            <h3 className="text-xl font-bold text-primary mt-6 mb-3">Artikel 2. Toepasselijkheid</h3>
            <p className="mb-4">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>

            <h3 className="text-xl font-bold text-primary mt-6 mb-3">Artikel 3. {isPrivacy ? 'Gegevensverwerking' : 'Offertes'}</h3>
            <p className="mb-4">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};