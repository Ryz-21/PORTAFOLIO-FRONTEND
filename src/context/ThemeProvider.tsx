import { useEffect, useState, type PropsWithChildren } from 'react';
import { ThemeContext, type ThemeMode } from './ThemeContext';

const THEME_COLORS: Record<ThemeMode, string> = {
    white: '#ffffff',
    black: '#000000',
    color: '#eee7df',
};

export function ThemeProvider({ children }: PropsWithChildren) {
    const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
        const saved = localStorage.getItem('themeMode');
        return saved === 'white' || saved === 'color' || saved === 'black' ? saved : 'color';
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', themeMode === 'black');
        document.documentElement.classList.toggle('color-mode', themeMode === 'color');
        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', THEME_COLORS[themeMode]);
        localStorage.setItem('themeMode', themeMode);
    }, [themeMode]);

    const toggleTheme = () => setThemeMode((current) => {
        if (current === 'white') return 'black';
        if (current === 'black') return 'color';
        return 'white';
    });

    return (
        <ThemeContext.Provider value={{ themeMode, darkMode: themeMode === 'black', toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
