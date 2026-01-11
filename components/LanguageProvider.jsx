"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/lib/translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState("en");

    // Load language from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem("language");
        if (saved && translations[saved]) {
            setLanguage(saved);
        }
    }, []);

    const switchLanguage = (lang) => {
        if (translations[lang]) {
            setLanguage(lang);
            localStorage.setItem("language", lang);
        }
    };

    const t = translations[language];

    return (
        <LanguageContext.Provider value={{ language, switchLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
