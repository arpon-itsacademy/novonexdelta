import React from 'react';
import { Link } from 'react-router-dom';
import {
    BookOpen,
    Phone,
    Mail,
    MapPin,
    Heart,
    ShieldCheck,
    ArrowRight,
    Sparkles,
    Clock,
    Globe,
    MessageCircle,
    ChevronRight
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSettings } from '../../context/SettingsContext';
import { getLocalizedText } from '../../utils/localization';

export const Footer: React.FC = () => {
    const { t, language } = useLanguage();
    const { settings } = useSettings();
    const footer = settings?.footer_settings;
    const [logoError, setLogoError] = React.useState(false);

    const logoUrl = footer?.logo_url || settings?.logo_url || settings?.header_settings?.logo_url;

    const brandTitle = getLocalizedText(footer?.brand_title, footer?.brand_title_en, language)
        || (settings?.site_name ? settings.site_name.split(' ')[0] : 'NOVONEX');
    const brandSubtitle = getLocalizedText(footer?.brand_subtitle, footer?.brand_subtitle_en, language)
        || (settings?.site_name && settings.site_name.split(' ').length > 1 ? settings.site_name.split(' ').slice(1).join(' ') : 'EDU');

    const description = getLocalizedText(footer?.description, footer?.description_en, language) 
        || 'NovoNex is Bangladesh\'s premier online learning platform, empowering students with comprehensive exam preparation led by top educators.';
    
    const showBadge = footer?.show_badge !== false;
    const badgeText = getLocalizedText(footer?.badge_text, footer?.badge_text_en, language) || '100% Trusted Learning Platform';

    const col2Title = getLocalizedText(footer?.column_2_title, footer?.column_2_title_en, language) || 'Quick Links';
    const rawCol2Links = footer?.column_2_links && footer.column_2_links.length > 0
        ? footer.column_2_links
        : [
            { id: '1', label: 'Home', url: '/' },
            { id: '2', label: 'All Courses', url: '/courses' },
            { id: '3', label: 'Physics Courses', url: '/courses?category=hsc-physics' },
            { id: '4', label: 'Admission Preparation', url: '/courses?category=admission' },
        ];
    const col2Links = rawCol2Links.map(link => ({
        ...link,
        label: getLocalizedText(link.label, link.label_en, language) || link.label,
    }));

    const col3Title = getLocalizedText(footer?.column_3_title, footer?.column_3_title_en, language) || 'Top Subjects';
    const rawCol3Links = footer?.column_3_links && footer.column_3_links.length > 0
        ? footer.column_3_links
        : [
            { id: '1', label: 'HSC Physics Masterclass', url: '/courses?category=hsc-physics' },
            { id: '2', label: 'Complete Chemistry', url: '/courses?category=chemistry' },
            { id: '3', label: 'Higher Mathematics', url: '/courses?category=math' },
            { id: '4', label: 'Varsity & Medical Prep', url: '/courses?category=admission' },
        ];
    const col3Links = rawCol3Links.map(link => ({
        ...link,
        label: getLocalizedText(link.label, link.label_en, language) || link.label,
    }));

    const col4Title = getLocalizedText(footer?.column_4_title, footer?.column_4_title_en, language) || 'Contact & Support';
    const phone = footer?.phone || settings?.contact_phone || '+880 1700 000000';
    const phoneHours = getLocalizedText(footer?.phone_hours, footer?.phone_hours_en, language) || '10:00 AM - 10:00 PM (Sat - Thu)';
    const email = footer?.email || settings?.contact_email || 'support@novonexdelta.com';
    const address = getLocalizedText(footer?.address, footer?.address_en, language) || 'Dhaka, Bangladesh';
    const socialLinks = footer?.social_links || [];

    const defaultCopyright = `© 2026 ${brandTitle} ${brandSubtitle}. All rights reserved.`;
    const copyrightText = getLocalizedText(footer?.copyright_text, footer?.copyright_text_en, language)
        || defaultCopyright;

    const defaultCredit = 'Crafted with ❤️ for passionate learners';
    const bottomCredit = getLocalizedText(footer?.bottom_credit, footer?.bottom_credit_en, language) || defaultCredit;

    return (
        <footer className="relative pt-16 pb-12 bg-slate-100/80 dark:bg-[#07080c] text-slate-600 dark:text-slate-400 border-t border-slate-200/90 dark:border-white/10 transition-colors duration-200 overflow-hidden">
            {/* Ambient Background Glow Elements */}
            <div className="absolute top-0 left-1/3 -translate-x-1/2 w-[550px] h-[300px] bg-red-600/5 dark:bg-red-600/10 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[450px] h-[250px] bg-sky-500/5 dark:bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* 1. Sleek Top Banner Callout */}
                <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-rose-950/80 to-slate-900 border border-slate-800 dark:border-white/10 p-6 sm:p-8 mb-14 text-white overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-1.5 text-center md:text-left">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-rose-300 border border-red-500/30 text-[10px] font-black uppercase tracking-wider">
                            <Sparkles className="w-3.5 h-3.5 text-red-400" />
                            <span>Premier Online Academy</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                            Ready to Accelerate Your Academic Journey?
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                            Join thousands of ambitious students preparing for SSC, HSC & Admission exams with top educators.
                        </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                        <Link
                            to="/courses"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-black text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
                        >
                            <span>Browse All Courses</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* 2. Main 4-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
                    
                    {/* Brand Info Column */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            {logoUrl && !logoError ? (
                                <Link to="/" className="inline-flex items-center transition-transform hover:opacity-95">
                                    <img
                                        src={logoUrl}
                                        alt={`${brandTitle} ${brandSubtitle}`}
                                        onError={() => setLogoError(true)}
                                        className="h-10 sm:h-12 w-auto object-contain max-w-[200px]"
                                    />
                                </Link>
                            ) : (
                                <Link to="/" className="flex items-center gap-2.5 group">
                                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 text-white flex items-center justify-center font-black shadow-md text-sm">
                                        R
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white uppercase font-sans">
                                            {brandTitle}
                                        </span>
                                        <span className="text-[10px] font-black px-1.5 py-0.5 rounded-sm bg-sky-500/10 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400 border border-sky-500/30 uppercase tracking-wider">
                                            {brandSubtitle}
                                        </span>
                                    </div>
                                </Link>
                            )}
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {description}
                        </p>

                        {showBadge && (
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold w-fit shadow-xs">
                                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                <span>{badgeText}</span>
                            </div>
                        )}
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                            <span>{col2Title}</span>
                        </h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm">
                            {col2Links.map((link) => (
                                <li key={link.id || link.label}>
                                    {link.url.startsWith('http') ? (
                                        <a 
                                            href={link.url} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="group flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
                                        >
                                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                                            <span>{link.label}</span>
                                        </a>
                                    ) : (
                                        <Link 
                                            to={link.url} 
                                            className="group flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
                                        >
                                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                                            <span>{link.label}</span>
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Top Subjects & Programs */}
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                            <span>{col3Title}</span>
                        </h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm">
                            {col3Links.map((link) => (
                                <li key={link.id || link.label}>
                                    {link.url.startsWith('http') ? (
                                        <a 
                                            href={link.url} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="group flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
                                        >
                                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                                            <span>{link.label}</span>
                                        </a>
                                    ) : (
                                        <Link 
                                            to={link.url} 
                                            className="group flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
                                        >
                                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                                            <span>{link.label}</span>
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Info & Support */}
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                            <span>{col4Title}</span>
                        </h4>
                        
                        <div className="space-y-3 text-xs sm:text-sm">
                            {phone && (
                                <div className="p-3 rounded-2xl bg-white/80 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 flex items-start gap-3 transition-colors">
                                    <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <a href={`tel:${phone}`} className="font-bold text-slate-900 dark:text-white hover:underline block font-mono text-xs">
                                            {phone}
                                        </a>
                                        {phoneHours && (
                                            <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                                                <Clock className="w-3 h-3 text-emerald-500" />
                                                <span>{phoneHours}</span>
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )}

                            {email && (
                                <div className="p-3 rounded-2xl bg-white/80 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 flex items-center gap-3 transition-colors">
                                    <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4" />
                                    </div>
                                    <a href={`mailto:${email}`} className="font-bold text-slate-900 dark:text-white hover:underline truncate text-xs">
                                        {email}
                                    </a>
                                </div>
                            )}

                            {address && (
                                <div className="p-3 rounded-2xl bg-white/80 dark:bg-white/5 border border-slate-200/90 dark:border-white/10 flex items-center gap-3 transition-colors">
                                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                                        <MapPin className="w-4 h-4" />
                                    </div>
                                    <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                                        {address}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Social Links Pill Bar */}
                        {socialLinks.length > 0 && (
                            <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/10">
                                <div className="flex flex-wrap items-center gap-2">
                                    {socialLinks.map((soc) => (
                                        <a
                                            key={soc.id || soc.platform}
                                            href={soc.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-3 py-1.5 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-950 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 text-xs font-bold capitalize transition-all duration-200 shadow-2xs"
                                        >
                                            {soc.platform}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                </div>

                {/* 3. Bottom Copyright & Credits Bar */}
                <div className="pt-8 border-t border-slate-200/90 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <div>{copyrightText}</div>
                    
                    <div className="flex items-center gap-4 text-xs font-semibold">
                        <Link to="/courses" className="hover:text-slate-900 dark:hover:text-white transition-colors">Courses</Link>
                        <span>•</span>
                        <Link to="/login" className="hover:text-slate-900 dark:hover:text-white transition-colors">Portal Login</Link>
                        <span>•</span>
                        <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                            <span>{bottomCredit}</span>
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
};
