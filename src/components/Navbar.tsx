import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Palette } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LangContext";
import { LANGUAGE_LABELS, nextLang, type TranslationKey } from "../i18n";

const navLinks: { labelKey: TranslationKey; href: string }[] = [
  { labelKey: "nav.home", href: "#inicio" },
  { labelKey: "nav.about", href: "#sobre-mi" },
  { labelKey: "nav.projects", href: "#proyectos" },
  { labelKey: "nav.services", href: "#servicios" },
  { labelKey: "nav.contact", href: "#contacto" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#inicio");
  const { darkMode, themeMode, toggleTheme } = useTheme();
  const { t, lang, toggleLang } = useLang();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    document
      .querySelector(href)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled
        ? "py-4 bg-white/80 dark:bg-black/80 backdrop-fix border-b-2 border-black dark:border-white"
        : "py-8 bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <button
          className="group cursor-pointer flex items-center space-x-2"
          onClick={() => handleNavClick("#inicio")}
        >
          <div className="logo-mark w-8 h-8 flex items-center justify-center font-medium text-lg group-hover:rotate-[360deg] transition-transform duration-700">
            L
          </div>
          <span className="logo-name font-black text-xl tracking-tight uppercase">Valdivia.</span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`nav-item hover:opacity-60 ${activeSection === link.href ? "opacity-60" : ""
                }`}
            >
              {t(link.labelKey)}
            </button>
          ))}

          <button
            onClick={toggleLang}
            className="px-3 py-1 border-2 border-black dark:border-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
            aria-label={`Idioma: ${LANGUAGE_LABELS[(lang)]}`}
          >
            {(lang).toUpperCase()}
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 border-2 border-black dark:border-white rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
          >
            {themeMode === "color" ? <Palette size={18} /> : darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={toggleLang}
            className="px-3 py-1 border-2 border-black dark:border-white rounded-full font-black text-xs uppercase tracking-widest"
            aria-label={`Idioma: ${LANGUAGE_LABELS[nextLang(lang)]}`}
          >
            {nextLang(lang).toUpperCase()}
          </button>
          <button onClick={toggleTheme} className="p-1">
            {themeMode === "color" ? <Palette size={20} /> : darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white dark:bg-black z-40 flex flex-col items-center justify-center space-y-8 transition-all duration-500 transform ${isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
          } md:hidden mobile-overlay`}
      >
        <button
          className="absolute top-8 right-8"
          onClick={() => setIsMenuOpen(false)}
        >
          <X size={32} />
        </button>

        {navLinks.map((link) => (
          <button
            key={link.href}
            onClick={() => handleNavClick(link.href)}
            className="text-4xl font-black uppercase tracking-tighter hover:opacity-50 transition-all"
          >
            {t(link.labelKey)}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
