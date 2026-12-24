import { createContext, useContext } from 'react';
import { getTranslations } from '../constants/translations';

const LanguageContext = createContext({
  language: 'uz',
  t: getTranslations('uz'),
});

export const LanguageProvider = ({ language = 'uz', children }) => {
  const t = getTranslations(language);
  return (
    <LanguageContext.Provider value={{ language, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
