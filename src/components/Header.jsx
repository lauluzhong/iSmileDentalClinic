import { useBooking } from '../context/BookingContext';
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, ChevronLeft, Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Button from './Button';
import Style from './Style';
const logo = '/logo.png';
const logoWebP = '/logo.webp';
// Tightly-cropped wordmark (no transparent padding) — used on mobile so the logo reads larger
const logoTight = '/logo-tight.png';
const logoTightWebP = '/logo-tight.webp';

const Header = () => {
    const { openBooking } = useBooking();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [submenuTop, setSubmenuTop] = useState(0);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [activeSubmenu, setActiveSubmenu] = useState(null);
    const dropdownOpenTimer = useRef(null);
    const dropdownCloseTimer = useRef(null);
    const dropdownTriggerRefs = useRef({});
    const mobileToggleRef = useRef(null);
    const mobileSheetRef = useRef(null);
    const mobileCloseRef = useRef(null);
    const [portalReady, setPortalReady] = useState(false);
    const [visitedSubmenu, setVisitedSubmenu] = useState(false);
    const reduceMotion = useReducedMotion();
    const suppressDropdownFocusOpen = useRef(false);
    const navigate = useNavigate();
    const location = useLocation();

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    // Handle scroll effect for glass header.
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => () => {
        window.clearTimeout(dropdownOpenTimer.current);
        window.clearTimeout(dropdownCloseTimer.current);
    }, []);

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key !== 'Escape') return;

            if (mobileMenuOpen) {
                setMobileMenuOpen(false);
                window.requestAnimationFrame(() => mobileToggleRef.current?.focus());
                return;
            }

            if (activeDropdown) {
                const openDropdown = activeDropdown;
                suppressDropdownFocusOpen.current = true;
                setActiveDropdown(null);
                window.requestAnimationFrame(() => {
                    dropdownTriggerRefs.current[openDropdown]?.focus();
                    suppressDropdownFocusOpen.current = false;
                });
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [activeDropdown, mobileMenuOpen]);

    // The mobile sheet is portalled to <body>: the scrolled header carries a
    // backdrop-filter, which would otherwise trap a fixed child inside it.
    useEffect(() => { setPortalReady(true); }, []);

    // While the sheet is open: lock the page behind it, hide the sticky action
    // bar, keep Tab inside the sheet, and close if the viewport grows to desktop.
    useEffect(() => {
        if (!mobileMenuOpen) return undefined;
        const root = document.documentElement;
        const body = document.body;
        const prev = { root: root.style.overflow, body: body.style.overflow };
        root.style.overflow = 'hidden';
        body.style.overflow = 'hidden';
        root.classList.add('mobile-menu-open');

        const focusTimer = window.setTimeout(() => mobileCloseRef.current?.focus({ preventScroll: true }), 0);

        const trapTab = (event) => {
            if (event.key !== 'Tab') return;
            const sheet = mobileSheetRef.current;
            if (!sheet) return;
            const items = Array.from(sheet.querySelectorAll('a[href], button:not([disabled])'))
                .filter((el) => el.getClientRects().length > 0);
            if (!items.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (!sheet.contains(document.activeElement)) {
                event.preventDefault();
                first.focus();
            } else if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener('keydown', trapTab);

        const desktop = window.matchMedia('(min-width: 1025px)');
        const onDesktop = (event) => { if (event.matches) setMobileMenuOpen(false); };
        desktop.addEventListener?.('change', onDesktop);

        return () => {
            window.clearTimeout(focusTimer);
            document.removeEventListener('keydown', trapTab);
            desktop.removeEventListener?.('change', onDesktop);
            root.style.overflow = prev.root;
            body.style.overflow = prev.body;
            root.classList.remove('mobile-menu-open');
        };
    }, [mobileMenuOpen]);

    // Any route change closes the sheet (the page then lands on top via Layout).
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    // Mobile header state (CSS scopes it to <=1024px; desktop unaffected):
    // once scrolled, the logo fades out and only a small floating frosted
    // circular burger chip remains top-right (all pages). No page opens on a
    // dark hero any more, so the old immersive/dark variants are gone.
    const isCollapsed = isScrolled;

    const navLinks = [
        {
            name: 'About Us',
            path: '/about',
            dropdown: [
                { name: 'Our Journey', hash: '#journey' },
                { name: 'Our Founder', hash: '#founder' },
                { name: 'Our Team', hash: '#team' },
            ]
        },
        {
            name: 'Our Services', path: '/services',
            
            dropdown: [
                { label: "Featured Services" },
                { name: 'Myofunctional Orthodontics', path: '/services/children/myofunctional' },
                { name: 'Clear Aligners', path: '/services/straighten/clear-aligners' },
                { name: 'Braces', path: '/services/straighten/braces' },
                { name: 'Dental Implants', path: '/services/replace/dental-implants' },
                { name: 'Wisdom Tooth Removal', path: '/services/protect/wisdom-tooth' },
                { name: 'Crowns & Bridges', path: '/services/protect/crowns-bridges' },
                { name: 'Cosmetic Dentistry', path: '/services/enhance/cosmetic-dentistry' },
                { divider: true },
                { label: "All Services" },
                { name: 'Straighten Teeth', path: '/services/straighten' },
                { name: 'Replace Teeth', path: '/services/replace' },
                { name: 'Protect & Repair', path: '/services/protect' },
                { name: 'Enhance Smile', path: '/services/enhance' },
                { name: 'Children & Growth', path: '/services/children' },
            ]
        },
        { name: 'Our Reviews', path: '/reviews' },
        { name: 'Learning Centre', path: '/blog' },
        { name: 'Contact', path: '/contact' },
        { name: 'Careers', path: '/careers' },
        { name: 'FAQ', path: '/faq' },
    ];

    const handleDropdownClick = (path, hashOrPath) => {

        if (hashOrPath && hashOrPath.startsWith('#')) {
            // It's a hash anchor on the parent page
            if (location.pathname === path) {
                const element = document.getElementById(hashOrPath.replace('#', ''));
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            } else {
                navigate(path);
                setTimeout(() => {
                    const element = document.getElementById(hashOrPath.replace('#', ''));
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        } else if (hashOrPath) {
            // It's a full path (e.g., /services/straighten)
            if (location.pathname === hashOrPath) {
                scrollToTop();
            } else {
                navigate(hashOrPath);
            }
        } else {
            // Just the parent path
            if (location.pathname === path) {
                scrollToTop();
            } else {
                navigate(path);
            }
        }
        setMobileMenuOpen(false);
        setActiveSubmenu(null);
    };

    // Submenu reset happens in AnimatePresence's onExitComplete — after the
    // panel has fully animated out — so the user never sees it snap back and
    // there is no timer window where reopening lands on a stale submenu.
    const handleMobileMenuClose = () => {
        setMobileMenuOpen(false);
    };

    // Closing from inside the sheet (the X) hands focus back to the burger.
    const closeMobileMenuToToggle = () => {
        setMobileMenuOpen(false);
        window.requestAnimationFrame(() => mobileToggleRef.current?.focus({ preventScroll: true }));
    };

    const isCurrent = (path) => location.pathname === path || location.pathname.startsWith(`${path}/`);

    // Sheet motion: the sheet fades in (Framer) and, on first showing only,
    // the rows rise into place one after another (CSS, see .is-stagger).
    // Under reduced motion both collapse to a plain cross-fade.
    const sheetEase = [0.16, 1, 0.3, 1];

    const openDropdownWithIntent = (name) => {
        window.clearTimeout(dropdownCloseTimer.current);
        window.clearTimeout(dropdownOpenTimer.current);
        dropdownOpenTimer.current = window.setTimeout(() => {
            setActiveDropdown(name);
        }, activeDropdown ? 160 : 100);
    };

    const closeDropdownWithIntent = () => {
        window.clearTimeout(dropdownOpenTimer.current);
        window.clearTimeout(dropdownCloseTimer.current);
        dropdownCloseTimer.current = window.setTimeout(() => {
            setActiveDropdown(null);
        }, 250);
    };

    const openDropdownForFocus = (name) => {
        if (suppressDropdownFocusOpen.current) return;
        window.clearTimeout(dropdownOpenTimer.current);
        window.clearTimeout(dropdownCloseTimer.current);
        setActiveDropdown(name);
    };

    // Find the current active submenu object
    const activeSubmenuData = navLinks.find(link => link.name === activeSubmenu);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''} ${isCollapsed ? 'header-collapsed' : ''}`}>
            <div className="container header-container">
                <div className="header-left">
                    <Link
                        to="/"
                        className="logo-link" data-analytics-click="logo-header"
                        onClick={(e) => {
                            if (location.pathname === '/') {
                                e.preventDefault();
                                scrollToTop();
                            }
                        }}
                    >
                        <picture>
                          {/* width/height per <source>: each art-directed variant has its own
                              intrinsic ratio (tight wordmark is 3:2-ish, padded logo is square).
                              Without these the browser reserves a square box for the tight crop. */}
                          <source media="(max-width: 1024px)" type="image/webp" srcSet={logoTightWebP} width="320" height="215" />
                          <source media="(max-width: 1024px)" type="image/png" srcSet={logoTight} width="462" height="310" />
                          <source type="image/webp" srcSet={logoWebP} width="320" height="320" />
                          <source type="image/png" srcSet={logo} width="500" height="500" />
                          <img className="site-logo-img" src={logo} alt="iSmile Dental Clinic" width="500" height="500" loading="eager" decoding="async" style={{ height: '110px', width: 'auto', transition: 'height 0.3s ease' }} />
                        </picture>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="desktop-nav" aria-label="Primary navigation">
                        <ul className="nav-list">
                            {navLinks.map((link) => (
                                <li
                                    key={link.name}
                                    className="nav-item"
                                    onMouseEnter={() => link.dropdown && openDropdownWithIntent(link.name)}
                                    onMouseLeave={closeDropdownWithIntent}
                                    onFocusCapture={() => link.dropdown && openDropdownForFocus(link.name)}
                                    onBlur={(event) => {
                                        if (!event.currentTarget.contains(event.relatedTarget)) {
                                            setActiveDropdown(null);
                                        }
                                    }}
                                >
                                    {link.path ? (
                                        <Link
                                            to={link.path}
                                            ref={(node) => { dropdownTriggerRefs.current[link.name] = node; }}
                                            className={`nav-link${location.pathname === link.path || location.pathname.startsWith(`${link.path}/`) ? ' nav-link-active' : ''}`} data-analytics-click="nav-link" data-analytics-label={link.name}
                                            aria-haspopup={link.dropdown ? 'true' : undefined}
                                            aria-expanded={link.dropdown ? activeDropdown === link.name : undefined}
                                            aria-controls={link.dropdown ? `desktop-dropdown-${link.name.toLowerCase().replaceAll(' ', '-')}` : undefined}
                                            onClick={(e) => {
                                                setActiveDropdown(null);
                                                if (location.pathname === link.path) {
                                                    e.preventDefault();
                                                    scrollToTop();
                                                }
                                            }}
                                        >
                                            {link.name}
                                            {link.dropdown && <ChevronDown size={14} className="dropdown-icon" />}
                                        </Link>
                                    ) : (
                                        <div className="nav-link" style={{ cursor: 'default' }}>
                                            {link.name}
                                            {link.dropdown && <ChevronDown size={14} className="dropdown-icon" />}
                                        </div>
                                    )}

                                    {/* Dropdown Menu */}
                                    {link.dropdown && (
                                        <div
                                            id={`desktop-dropdown-${link.name.toLowerCase().replaceAll(' ', '-')}`}
                                            className={`dropdown-menu ${activeDropdown === link.name ? 'active' : ''}`}
                                            aria-hidden={activeDropdown !== link.name}
                                        >
                                            {link.dropdown.map((item, i) => (
                                                item.label ? (
                                                    <div key={item.label} className="dropdown-label">{item.label}</div>
                                                ) : item.divider ? (
                                                    <div key={`divider-${i}`} className="dropdown-divider" />
                                                ) : (
                                                    <Link
                                                        key={item.name}
                                                        to={item.hash ? `${link.path}${item.hash}` : item.path}
                                                        className="dropdown-item"
                                                        data-analytics-click="nav-dropdown-link"
                                                        data-analytics-label={item.name}
                                                        onClick={(event) => {
                                                            event.preventDefault();
                                                            handleDropdownClick(link.path, item.hash || item.path);
                                                            setActiveDropdown(null);
                                                        }}
                                                    >
                                                        {item.name}
                                                    </Link>
                                                )
                                            ))}
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                {/* Action Button */}
                <div className="header-actions">
                    <Button variant="outline" className="header-book" data-analytics-click="header-booking" onClick={() => openBooking('', 'header-desktop')}>Book a Visit</Button>
                </div>

                {/* Mobile Menu Toggle */}
                {/* Opening always resets to the top-level list; closing resets it
                    via onExitComplete once the panel is gone. */}
                <button type="button" className="mobile-toggle" ref={mobileToggleRef} aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" onClick={() => {
                    if (mobileMenuOpen) {
                        handleMobileMenuClose();
                    } else {
                        setActiveSubmenu(null);
                        setMobileMenuOpen(true);
                    }
                }}>
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile navigation sheet (<=1024px). It covers the whole screen in
                one soft surface: links sit low, in thumb reach, with the booking
                button and the logo on the bottom row. Portalled to <body>. */}
            {portalReady && createPortal(
                <AnimatePresence onExitComplete={() => { setActiveSubmenu(null); setVisitedSubmenu(false); }}>
                    {mobileMenuOpen && (
                        <motion.div
                            id="mobile-navigation"
                            ref={mobileSheetRef}
                            role="dialog"
                            aria-modal="true"
                            aria-label="Mobile navigation"
                            className="mobile-sheet"
                            data-lenis-prevent
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.22, ease: sheetEase }}
                        >
                            <button
                                type="button"
                                className="mobile-sheet-close"
                                ref={mobileCloseRef}
                                aria-label="Close navigation menu"
                                onClick={closeMobileMenuToToggle}
                            >
                                <X size={24} strokeWidth={2.25} />
                            </button>

                            <div className={`mobile-sheet-scroll${activeSubmenu ? ' is-sub' : ''}`}>
                                <AnimatePresence mode="wait" initial={false}>
                                    {!activeSubmenu ? (
                                        <motion.nav
                                            key="main-menu"
                                            aria-label="Mobile navigation"
                                            className="mobile-sheet-view"
                                            initial={{ opacity: 0, x: reduceMotion ? 0 : -16 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: reduceMotion ? 0 : -16 }}
                                            transition={{ duration: 0.18, ease: sheetEase }}
                                        >
                                            <ul className={`mobile-sheet-list${visitedSubmenu ? '' : ' is-stagger'}`}>
                                                {navLinks.map((link, i) => (
                                                    <li key={link.name} style={{ '--i': i }}>
                                                        {link.dropdown ? (
                                                            <button
                                                                type="button"
                                                                className={`mobile-sheet-link${isCurrent(link.path) ? ' is-current' : ''}`}
                                                                aria-haspopup="true"
                                                                aria-expanded={activeSubmenu === link.name}
                                                                onClick={(e) => {
                                                                    // The submenu title takes the place of the first
                                                                    // main-menu item: measure where that item sits
                                                                    // (the main list is bottom-anchored, so it depends
                                                                    // on the screen height) and start the submenu there.
                                                                    const scroller = e.currentTarget.closest('.mobile-sheet-scroll');
                                                                    const list = e.currentTarget.closest('.mobile-sheet-list');
                                                                    const firstRow = list?.firstElementChild;
                                                                    if (scroller && list && firstRow) {
                                                                        const listTop = Math.max(0, scroller.clientHeight - list.offsetHeight);
                                                                        setSubmenuTop(Math.round(listTop + Math.max(0, (firstRow.offsetHeight - 44) / 2)));
                                                                    }
                                                                    setVisitedSubmenu(true);
                                                                    setActiveSubmenu(link.name);
                                                                }}
                                                            >
                                                                <span>{link.name}</span>
                                                                <ChevronRight size={18} className="mobile-sheet-chevron" aria-hidden="true" />
                                                            </button>
                                                        ) : (
                                                            <Link
                                                                to={link.path}
                                                                className={`mobile-sheet-link${isCurrent(link.path) ? ' is-current' : ''}`}
                                                                aria-current={location.pathname === link.path ? 'page' : undefined}
                                                                data-analytics-click="nav-link"
                                                                data-analytics-label={link.name}
                                                                onClick={(e) => {
                                                                    if (location.pathname === link.path) {
                                                                        e.preventDefault();
                                                                        scrollToTop();
                                                                    }
                                                                    handleMobileMenuClose();
                                                                }}
                                                            >
                                                                {link.name}
                                                            </Link>
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.nav>
                                    ) : (
                                        <motion.nav
                                            key="submenu"
                                            aria-label={activeSubmenu}
                                            className="mobile-sheet-view is-submenu"
                                            style={{ marginTop: submenuTop }}
                                            initial={{ opacity: 0, x: reduceMotion ? 0 : 16 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: reduceMotion ? 0 : 16 }}
                                            transition={{ duration: 0.18, ease: sheetEase }}
                                        >
                                            {/* Back arrow and the section title share one line. */}
                                            <div className="mobile-sheet-subhead">
                                                <button
                                                    type="button"
                                                    className="mobile-sheet-back"
                                                    aria-label="Back to main menu"
                                                    onClick={() => setActiveSubmenu(null)}
                                                >
                                                    <ChevronLeft size={22} />
                                                </button>
                                                {activeSubmenuData?.path ? (
                                                    <Link
                                                        to={activeSubmenuData.path}
                                                        className="mobile-sheet-subtitle"
                                                        onClick={() => {
                                                            handleMobileMenuClose();
                                                            scrollToTop();
                                                        }}
                                                    >
                                                        {activeSubmenu}
                                                    </Link>
                                                ) : (
                                                    <div className="mobile-sheet-subtitle">{activeSubmenu}</div>
                                                )}
                                            </div>

                                            <ul className="mobile-sheet-list mobile-sheet-sublist">
                                                {activeSubmenuData?.dropdown?.map((subItem, subIndex) => (
                                                    subItem.divider ? (
                                                        <li key={`divider-${subIndex}`} className="mobile-sheet-gap" aria-hidden="true" />
                                                    ) : subItem.label ? (
                                                        <li key={subItem.label} className="mobile-sheet-label">{subItem.label}</li>
                                                    ) : (
                                                        <li key={subItem.name}>
                                                            <Link
                                                                to={subItem.hash ? `${activeSubmenuData.path}${subItem.hash}` : subItem.path}
                                                                onClick={(event) => {
                                                                    event.preventDefault();
                                                                    handleDropdownClick(activeSubmenuData.path, subItem.hash || subItem.path);
                                                                }}
                                                                className={`mobile-sheet-sublink${subItem.path && location.pathname === subItem.path ? ' is-current' : ''}`}
                                                                data-analytics-click="nav-dropdown-link"
                                                                data-analytics-label={subItem.name}
                                                            >
                                                                {subItem.name}
                                                            </Link>
                                                        </li>
                                                    )
                                                ))}
                                            </ul>
                                        </motion.nav>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Bottom row: the booking button on the left, the logo
                                (the way home) on the right. The sticky action bar is
                                hidden while the sheet is open, so this is the only
                                primary button on screen. */}
                            <div className="mobile-sheet-foot is-stagger" style={{ '--i': navLinks.length }}>
                                <Button
                                    variant="primary"
                                    className="mobile-sheet-book"
                                    data-analytics-click="mobile-menu-booking"
                                    onClick={() => {
                                        handleMobileMenuClose();
                                        openBooking('', 'mobile-menu');
                                    }}
                                >
                                    Book a Visit
                                </Button>
                                <Link
                                    to="/"
                                    className="mobile-sheet-home"
                                    aria-label="Back to the homepage"
                                    onClick={(e) => {
                                        if (location.pathname === '/') {
                                            e.preventDefault();
                                            scrollToTop();
                                        }
                                        handleMobileMenuClose();
                                    }}
                                >
                                    <picture>
                                        <source type="image/webp" srcSet={logoTightWebP} />
                                        <img src={logoTight} alt="iSmile — home" width="462" height="310" />
                                    </picture>
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}

            <Style>{`
        .header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            transition: all 0.3s ease;
            padding: 20px 0;
            /* Unscrolled, the bar has no edge of its own: a blurred translucent
               panel ends in a hard horizontal cut, which is invisible over a
               white page and glaringly obvious the moment a hero photo runs up
               to the top of the viewport. The tint now fades out downward
               instead, so the header dissolves into whatever is behind it while
               still keeping the nav links legible over an image.
               The blur is kept only for the scrolled state, where the bar is
               opaque enough to own a boundary. */
            background: linear-gradient(180deg, rgba(248, 250, 252, 0.72) 0%, rgba(248, 250, 252, 0.42) 52%, rgba(248, 250, 252, 0) 100%);
        }

        .header.scrolled {
            padding: 15px 0;
            background: rgba(248, 250, 252, 0.7);
            backdrop-filter: blur(20px);
        }

        /* Scroll edge, not a divider: where floating chrome overlaps content,
           the separation is a short fade out of the bar's own tint rather than
           a 1px-ish shadow line ruled across the full width. */
        .header.scrolled::after {
            content: '';
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            height: 18px;
            pointer-events: none;
            background: linear-gradient(180deg, rgba(248, 250, 252, 0.55) 0%, rgba(248, 250, 252, 0) 100%);
        }

        .header-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .header-left {
            display: flex;
            align-items: center;
            gap: 60px;
        }

        .logo-text {
            font-family: var(--font-heading);
            font-weight: 700;
            font-size: 2rem;
            color: var(--color-primary);
        }
        
        .logo-star {
            color: var(--color-secondary);
        }

        .logo-link picture {
            display: block;
            line-height: 0;
        }

        .logo-link img {
            width: auto !important;
            object-fit: contain;
            background: transparent;
            display: block;
        }

        .nav-list {
            display: flex;
            gap: 30px;
            list-style: none;
            margin: 0;
            padding: 0;
        }

        .nav-item {
            position: relative;
        }

        .nav-link {
            font-weight: 500;
            font-size: 0.95rem;
            display: flex;
            align-items: center;
            gap: 4px;
            padding: 10px 0;
        }
        
        .nav-link:hover,
        .nav-link-active {
            color: var(--color-primary);
        }

        .dropdown-menu {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%) translateY(10px);
            background: rgba(248, 250, 252, 0.95);
            min-width: 200px;
            padding: 10px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            opacity: 0;
            visibility: hidden;
            /* Scoped rather than "all", which also animated colour/background
               and repainted the whole dropdown on hover for no visible gain. */
            transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
            border: 1px solid rgba(0,0,0,0.05);
        }

        .dropdown-menu.active {
            opacity: 1;
            visibility: visible;
            transform: translateX(-50%) translateY(0);
        }

        .dropdown-item {
            display: block;
            padding: 10px 15px;
            border-radius: 8px;
            cursor: pointer;
            transition: background 0.2s;
            font-size: 0.9rem;
            white-space: nowrap;
        }

        .dropdown-item:hover {
            background: var(--color-tint-blue);
            color: var(--color-primary);
        }

        .dropdown-item:active {
            background: var(--color-pastel-blue);
        }

        .dropdown-divider {
            height: 1px;
            background: rgba(0,0,0,0.08);
            margin: 8px 0;
        }

        .dropdown-label {
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #94a3b8;
            padding: 12px 15px 4px;
            pointer-events: none;
        }

        .mobile-toggle {
            display: none;
            cursor: pointer;
            border: 0;
            font: inherit;
        }

        .desktop-nav {
            display: block;
        }
        
        /* Mobile navigation sheet. Hidden above 1024px; desktop nav untouched. */
        .mobile-sheet { display: none; }

        @media (max-width: 1024px) {
            .mobile-sheet {
                position: fixed;
                inset: 0;
                height: 100dvh;
                z-index: 2000;
                display: flex;
                flex-direction: column;
                background: var(--color-bg-cream);
                color: var(--color-text-charcoal);
                padding: 0 30px calc(clamp(30px, 6vh, 56px) + env(safe-area-inset-bottom));
                overscroll-behavior: contain;
            }

            /* The X sits exactly where the burger chip was, so the burger
               reads as turning into the X. Bare glyph, 44px target. */
            .mobile-sheet-close {
                position: absolute;
                top: 18px;
                right: 20px;
                width: 44px;
                height: 44px;
                display: flex;
                align-items: center;
                justify-content: center;
                border: 0;
                padding: 0;
                border-radius: 50%;
                background: transparent;
                color: var(--color-text-charcoal);
                cursor: pointer;
                z-index: 2;
                -webkit-tap-highlight-color: transparent;
                transition: transform 0.1s ease, background 0.18s ease;
            }
            .mobile-sheet-close:active { transform: scale(0.94); background: rgba(16, 42, 51, 0.06); }

            /* The main list sits at the bottom of the sheet (thumb reach). A
               submenu is not bottom-anchored: its title starts where the first
               main item sat (inline margin-top, measured on drill-in) and its
               items flow down; a long one (Our Services) scrolls inside. */
            .mobile-sheet-scroll {
                flex: 1 1 auto;
                min-height: 0;
                margin-top: 62px;
                display: flex;
                flex-direction: column;
                overflow-y: auto;
                overflow-x: hidden;
                overscroll-behavior: contain;
                -webkit-overflow-scrolling: touch;
                scrollbar-width: none;
            }
            .mobile-sheet-scroll::-webkit-scrollbar { display: none; }
            /* A long submenu fades out at the bottom edge, so it is plain
               that there is more to scroll to, and at the top edge, so a
               scrolled title is not cut off hard under the X. */
            .mobile-sheet-scroll.is-sub {
                -webkit-mask-image: linear-gradient(to bottom, transparent, #000 18px, #000 calc(100% - 28px), transparent);
                mask-image: linear-gradient(to bottom, transparent, #000 18px, #000 calc(100% - 28px), transparent);
            }
            .mobile-sheet-view { margin-top: auto; width: 100%; }

            @keyframes mobileSheetRise {
                from { opacity: 0; transform: translateY(14px); }
                to { opacity: 1; transform: none; }
            }
            .mobile-sheet-list.is-stagger > li,
            .mobile-sheet-foot.is-stagger {
                animation: mobileSheetRise 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;
                animation-delay: calc(50ms + var(--i, 0) * 35ms);
            }
            @media (prefers-reduced-motion: reduce) {
                .mobile-sheet-list.is-stagger > li,
                .mobile-sheet-foot.is-stagger { animation: none; }
            }

            .mobile-sheet-list {
                list-style: none;
                margin: 0;
                padding: 0;
            }
            /* Room under the last submenu item so it clears the bottom fade
               when the list is scrolled to its end. (Must come after the
               padding reset above, or the reset wins.) */
            .mobile-sheet-sublist { padding-bottom: 32px; }

            .mobile-sheet-link {
                display: flex;
                align-items: center;
                gap: 8px;
                width: 100%;
                min-height: 48px;
                padding: clamp(9px, 2.3vh, 20px) 4px;
                border: 0;
                background: transparent;
                cursor: pointer;
                text-align: left;
                text-decoration: none;
                font-family: var(--font-heading);
                font-size: 24px;
                font-weight: 500;
                line-height: 1.2;
                letter-spacing: 0;
                color: var(--color-text-grey);
                -webkit-tap-highlight-color: transparent;
                transition: color 0.18s ease;
            }
            .mobile-sheet-link.is-current,
            .mobile-sheet-link:active,
            .mobile-sheet-link:focus-visible { color: var(--color-text-charcoal); }
            @media (hover: hover) {
                .mobile-sheet-link:hover { color: var(--color-text-charcoal); }
                .mobile-sheet-sublink:hover { color: var(--color-text-charcoal); }
            }
            .mobile-sheet-chevron { flex: 0 0 auto; opacity: 0.6; margin-top: 2px; }

            .mobile-sheet-subhead {
                display: flex;
                align-items: center;
                gap: 6px;
                margin: 0 0 6px -10px;
            }
            .mobile-sheet-back {
                flex: 0 0 auto;
                width: 44px;
                height: 44px;
                display: flex;
                align-items: center;
                justify-content: center;
                border: 0;
                padding: 0;
                border-radius: 50%;
                background: transparent;
                color: var(--color-text-charcoal);
                cursor: pointer;
                -webkit-tap-highlight-color: transparent;
            }
            .mobile-sheet-back:active { background: rgba(16, 42, 51, 0.06); }
            .mobile-sheet-subtitle {
                display: flex;
                align-items: center;
                min-height: 44px;
                font-family: var(--font-heading);
                font-size: 24px;
                font-weight: 500;
                line-height: 1.2;
                color: var(--color-text-charcoal);
                text-decoration: none;
            }
            .mobile-sheet-sublink {
                display: flex;
                align-items: center;
                min-height: 44px;
                padding: 8px 4px;
                font-family: var(--font-heading);
                font-size: 19px;
                font-weight: 500;
                line-height: 1.2;
                color: var(--color-text-grey);
                text-decoration: none;
                -webkit-tap-highlight-color: transparent;
                transition: color 0.18s ease;
            }
            .mobile-sheet-sublink.is-current,
            .mobile-sheet-sublink:active,
            .mobile-sheet-sublink:focus-visible { color: var(--color-text-charcoal); }
            .mobile-sheet-label {
                padding: 6px 4px 2px;
                font-size: 0.7rem;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--color-text-grey);
            }
            .mobile-sheet-gap { height: 10px; }

            .mobile-sheet-foot {
                flex: 0 0 auto;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                margin-top: clamp(20px, 4.5vh, 40px);
            }
            .mobile-sheet-book { min-height: 48px; }
            .mobile-sheet-home {
                display: inline-flex;
                align-items: center;
                min-height: 44px;
                -webkit-tap-highlight-color: transparent;
            }
            .mobile-sheet-home picture { display: block; line-height: 0; }
            .mobile-sheet-home img { height: 40px; width: auto; display: block; }

            .mobile-sheet-close:focus-visible,
            .mobile-sheet-link:focus-visible,
            .mobile-sheet-sublink:focus-visible,
            .mobile-sheet-subtitle:focus-visible,
            .mobile-sheet-back:focus-visible,
            .mobile-sheet-home:focus-visible {
                outline: 2px solid var(--color-primary);
                outline-offset: 3px;
                border-radius: 8px;
            }

            /* The sticky Call / WhatsApp / Book bar steps aside while the sheet is open. */
            .mobile-menu-open .sticky-action-bar { visibility: hidden; }
        }

        .nav-link:focus-visible,
        .dropdown-item:focus-visible,
        .mobile-toggle:focus-visible {
            outline: 2px solid var(--color-primary);
            outline-offset: 3px;
        }

        @media (max-width: 1024px) {
            .desktop-nav, .header-actions {
                display: none;
            }
            .mobile-toggle {
                display: block;
            }
        }

        @media (max-width: 1024px) {
            .header {
                padding: 10px 0;
                background: transparent !important;
                backdrop-filter: none !important;
                /* .header.scrolled also sets a box-shadow. On mobile the bar itself
                   is transparent, so that shadow had nothing to sit under and read
                   as a faint full-width line hanging in mid-air at the header's
                   bottom edge — a ghost of a nav bar that isn't drawn. Needs
                   !important to beat .header.scrolled, same as the two above. */
                box-shadow: none !important;
            }
            /* Same reasoning for the desktop scroll-edge fade: there is no bar
               here for it to hang from, so it would read as the same ghost line. */
            .header.scrolled::after {
                display: none;
            }
            /* One mobile header treatment for every page (the Home one): there is
               no bar. The container is a transparent layout box — the logo sits
               directly on the page, and the only chrome is the floating burger
               chip on the right, which morphs from rounded-rect to circle once
               the page scrolls. Previously only Home got this and every other
               page rendered a frosted pill with the logo trapped inside it. */
            .header-container {
                background: transparent;
                backdrop-filter: none;
                -webkit-backdrop-filter: none;
                border: none;
                box-shadow: none;
                margin: 0 16px;
                padding: 0 4px;
                height: 60px;
                position: relative;
                justify-content: space-between !important;
                transition: height 0.3s ease;
            }
            .logo-link img {
                transition: filter 0.35s ease, height 0.3s ease !important;
            }

            /* Collapsed state (scrolled, all pages): the bar disappears entirely —
               only a small floating frosted burger chip stays top-right. The header
               ignores pointer events except for the chip and the open menu. */
            .logo-link { transition: opacity 0.3s ease; }
            .header.header-collapsed { pointer-events: none; }
            .header.header-collapsed .logo-link {
                opacity: 0;
                pointer-events: none;
            }
            .header.header-collapsed .mobile-toggle {
                pointer-events: auto;
                width: 44px;
                height: 44px;
                padding: 0;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.85);
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                box-shadow: 0 4px 14px rgba(16, 42, 51, 0.18);
                color: var(--color-text-charcoal) !important;
            }
            .header.scrolled .header-container {
                margin: 0 16px;
                height: 54px;
            }
            .header.scrolled .logo-link img {
                height: 40px !important;
            }
            
            .logo-link {
                position: static !important;
                transform: none !important;
            }
            .logo-link img {
                height: 44px !important;
                width: auto !important;
                object-fit: contain;
                background: transparent;
                display: block;
            }
            
            /* Unscrolled chip: a rounded-rect frosted square that reads on the
               light page backgrounds every page now opens with. */
            .mobile-toggle {
                display: flex !important;
                align-items: center;
                justify-content: center;
                margin-left: 0 !important;
                background: rgba(255, 255, 255, 0.85);
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                box-shadow: 0 4px 14px rgba(16, 42, 51, 0.14);
                color: var(--color-text-charcoal);
                border-radius: 14px;
                width: 44px;
                height: 44px;
                padding: 0;
                transition: background 0.35s ease, color 0.35s ease, width 0.3s ease, height 0.3s ease, border-radius 0.3s ease, box-shadow 0.35s ease;
            }
        }
      `}</Style>
        </header>
    );
};

export default Header;
