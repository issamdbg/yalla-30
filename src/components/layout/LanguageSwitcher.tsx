import { useTranslation } from 'react-i18next';
import { Globe, Loader2 } from 'lucide-react';

import { useState } from 'react';
import { translateDOM, resetDOM } from '../../lib/dom-translator';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isTranslating, setIsTranslating] = useState(false);


  const changeLanguage = async (lng: string) => {
    const current = i18n.language.split('-')[0];
    if (lng === current) return;
    setIsTranslating(true);
    try {
      
      resetDOM();
      
      
      await i18n.changeLanguage(lng);
      document.documentElement.dir = i18n.dir();
      
      
      
      setTimeout(async () => {
        try {
          await translateDOM(lng);
        } catch(e) { console.error("DOM translation error:", e); }
        finally { setIsTranslating(false); }
      }, 100);
      
    } catch {
      setIsTranslating(false);
    }
  };

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'ar', label: 'العربية', flag: '🇲🇦' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', label: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', label: 'Português', flag: '🇵🇹' },
    { code: 'zh', label: '中文', flag: '🇨🇳' },
    { code: 'ja', label: '日本語', flag: '🇯🇵' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'tr', label: 'Türkçe', flag: '🇹🇷' }
  ];

  return (
    <div className="relative group" data-no-translate="true">
      <button 
        disabled={isTranslating}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-morocco-red dark:text-gray-300 dark:hover:text-morocco-red transition-colors focus:outline-none focus:ring-2 focus:ring-morocco-red rounded-md disabled:opacity-50"
      >
        {isTranslating ? <Loader2 className="w-4 h-4 animate-spin text-morocco-red" /> : <Globe className="w-4 h-4" />}
        <span className="uppercase">{i18n.language.split('-')[0]}</span>
      </button>

      <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-950 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden">
        <div className="p-2 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
           <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Select Language</span>
        </div>
        <div className="py-2 max-h-72 overflow-y-auto scrollbar-hide">
          {languages.map(lang => (
            <button 
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`flex items-center gap-3 px-4 py-3 text-sm w-full text-left hover:bg-morocco-red/5 transition-colors ${
                i18n.language.startsWith(lang.code) 
                  ? 'text-morocco-red font-black bg-morocco-red/5' 
                  : 'text-gray-700 dark:text-gray-300 font-bold'
              }`}
            >
              <span className="text-lg leading-none">{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
