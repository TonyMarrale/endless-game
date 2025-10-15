'use client';

/**
 * Componente placeholder per Google AdSense o altri network pubblicitari
 * 
 * Per implementare vero advertising:
 * 1. Registrati su Google AdSense (https://www.google.com/adsense/)
 * 2. Ottieni il tuo publisher ID
 * 3. Aggiungi lo script AdSense in app/layout.tsx
 * 4. Sostituisci il contenuto di questo componente con il codice AdSense
 * 
 * Esempio script da aggiungere in layout.tsx:
 * <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXX"></script>
 */

interface AdBannerProps {
  slot?: string;
  format?: 'horizontal' | 'vertical' | 'rectangle';
  className?: string;
}

export default function AdBanner({ 
  slot = 'demo-slot', 
  format = 'horizontal',
  className = '' 
}: AdBannerProps) {
  
  // Dimensioni in base al formato
  const dimensions = {
    horizontal: 'h-24 max-w-4xl',
    vertical: 'w-40 h-96',
    rectangle: 'w-80 h-64',
  };

  return (
    <div className={`${dimensions[format]} ${className}`}>
      {/* Placeholder per lo sviluppo */}
      <div className="w-full h-full bg-gray-800/30 border-2 border-dashed border-gray-700 rounded-lg flex items-center justify-center">
        <div className="text-center p-4">
          <p className="text-gray-500 text-sm font-semibold mb-1">
            📢 Ad Space
          </p>
          <p className="text-gray-600 text-xs">
            Slot: {slot}
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Integra Google AdSense qui
          </p>
        </div>
      </div>

      {/* 
        Quando implementi AdSense, decomment e configura:
        
        <ins 
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
          data-ad-slot={slot}
          data-ad-format={format === 'horizontal' ? 'horizontal' : 'auto'}
          data-full-width-responsive="true"
        />
      */}
    </div>
  );
}


