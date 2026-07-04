import { createContext, useContext, useState, ReactNode } from 'react';

type TranslationContextValue = {
    showTranslations: boolean;
    setShowTranslations: (value: boolean) => void;
};

const TranslationContext = createContext<TranslationContextValue>({
    showTranslations: false,
    setShowTranslations: () => {},
});

const savedShowTranslations = (): boolean => {
    try {
        return JSON.parse(localStorage.getItem('show-translations') ?? 'false') === true;
    } catch {
        return false;
    }
};

export const TranslationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [showTranslations, setShowTranslationsState] = useState<boolean>(savedShowTranslations);

    const setShowTranslations = (value: boolean) => {
        localStorage.setItem('show-translations', JSON.stringify(value));
        setShowTranslationsState(value);
    };

    return (
        <TranslationContext.Provider value={{ showTranslations, setShowTranslations }}>
            {children}
        </TranslationContext.Provider>
    );
};

export const useTranslation = () => useContext(TranslationContext);
