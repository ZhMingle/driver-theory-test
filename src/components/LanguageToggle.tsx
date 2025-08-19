'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-white hover:border-gray-300 transition-all duration-200 shadow-lg hover:shadow-xl"
      title={language === 'en' ? '切换到中文' : 'Switch to English'}
    >
      {language === 'en' ? '🇨🇳 中文' : '🇺🇸 EN'}
    </button>
  );
}
