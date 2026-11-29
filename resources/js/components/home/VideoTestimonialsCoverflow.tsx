import React, { useState, useEffect } from 'react';
import { getImageUrl } from '../../api/client';
import {
    Play,
    X,
    Sparkles,
    Star,
    CheckCircle2,
    Video,
    User,
    Quote,
    ChevronLeft,
    ChevronRight,
    ArrowRight
} from 'lucide-react';

export interface VideoTestimonialItem {
    id: string;
    name: string;
    role?: string;
    videoUrl: string;
    thumbnailUrl?: string;
    quote?: string;
    rating?: number;
}

export interface VideoTestimonialsProps {
    settings?: {
        sectionTag?: string;
        sectionTitle?: string;
        sectionSub?: string;
        items?: VideoTestimonialItem[];
    };
    isBuilder?: boolean;
}

export const getYouTubeVideoId = (url?: string): string | null => {
    if (!url) return null;
    const trimmed = url.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
        return trimmed;
    }
    const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
    if (shortsMatch) return shortsMatch[1];
    const liveMatch = trimmed.match(/youtube\.com\/live\/([a-zA-Z0-9_-]{11})/);
    if (liveMatch) return liveMatch[1];
    const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
    if (shortMatch) return shortMatch[1];
    const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    if (watchMatch) return watchMatch[1];
    const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[1];
    return null;
};

const DEFAULT_ITEMS: VideoTestimonialItem[] = [
    {
        id: '1',
        name: 'Samiul Islam',
        role: 'HSC & Admission Batch • BUET Candidate',
        videoUrl: 'https://youtu.be/Cbw_yhBGM_4',
        thumbnailUrl: '',
        quote: 'The conceptual clarity and chapter-wise live tests completely changed my exam strategy. The mentors guided me at every step!',
        rating: 5,
    },
    {
        id: '2',
        name: 'Khurshed Alam',
        role: 'Academic Cycle • Board GPA 5.00',
        videoUrl: 'https://youtu.be/Zt7yfNIbInQ',
        thumbnailUrl: '',
        quote: 'With full HD class archives and instant doubt-solving support, I achieved complete preparation without needing private home tutors.',
        rating: 5,
    },
];

export const VideoTestimonialsCoverflow: React.FC<VideoTestimonialsProps> = ({
    settings,
    isBuilder = false,
}) => {
    const sectionTag = settings?.sectionTag ?? 'Student Stories & Video Reviews';
    const sectionTitle = settings?.sectionTitle ?? 'What Our Students Say';
    const sectionSub = settings?.sectionSub ?? 'Real journeys, authentic feedback, and inspiring success stories shared by our learners.';

    const rawItems = settings?.items;
    const items: VideoTestimonialItem[] = (Array.isArray(rawItems) && rawItems.length > 0)
        ? rawItems.map((item, idx) => {
            const fallback = DEFAULT_ITEMS[idx] || DEFAULT_ITEMS[0];
            const isValidUrl = item.videoUrl && item.videoUrl.trim() && !item.videoUrl.includes('dQw4w9WgXcQ');
            return {
                ...item,
                name: (item.name && item.name !== 'Student Name' && item.name !== 'Farhan Islam' && item.name !== 'Sadia Afrin')
                    ? item.name
                    : fallback.name,
                role: item.role || fallback.role,
                videoUrl: isValidUrl ? item.videoUrl : fallback.videoUrl,
                quote: item.quote || fallback.quote,
                rating: item.rating || fallback.rating || 5,
            };
        })
        : DEFAULT_ITEMS;

    const [popupVideoId, setPopupVideoId] = useState<string | null>(null);

    // Keyboard ESC to close modal
    useEffect(() => {
        if (!popupVideoId) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setPopupVideoId(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [popupVideoId]);

    const handlePlayItem = (item: VideoTestimonialItem) => {
        const videoId = getYouTubeVideoId(item.videoUrl);
        if (videoId) {
            setPopupVideoId(videoId);
        } else if (item.videoUrl) {
            window.open(item.videoUrl, '_blank', 'noopener,noreferrer');
        }
    };

    // Calculate effective thumbnail URL
    const getItemThumbnail = (item: VideoTestimonialItem): string => {
        if (item.thumbnailUrl && item.thumbnailUrl.trim()) {
            return getImageUrl(item.thumbnailUrl.trim());
        }
        const videoId = getYouTubeVideoId(item.videoUrl);
        if (videoId) {
            return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        }
        return 'https://placehold.co/640x360/0f172a/38bdf8?text=Video+Testimonial';
    };

    return (
        <section className="relative py-16 sm:py-24 bg-slate-50 dark:bg-[#07080c] text-slate-900 dark:text-white overflow-hidden transition-colors duration-200 border-b border-slate-200/80 dark:border-white/10 font-sans">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-red-600/5 dark:bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute top-1/3 left-1/4 w-[450px] h-[250px] bg-sky-500/5 dark:bg-sky-500/10 rounded-full blur-[130px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3.5">
                    {sectionTag && (
                        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-black uppercase tracking-wider shadow-2xs">
                            <Sparkles className="w-3.5 h-3.5 fill-current" />
                            <span>{sectionTag}</span>
                        </div>
                    )}

                    {sectionTitle && (
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                            {sectionTitle.includes('Students Say') ? (
                                <>
                                    What Our{' '}
                                    <span className="bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
                                        Students Say
                                    </span>
                                </>
                            ) : (
                                sectionTitle
                            )}
                        </h2>
                    )}

                    {sectionSub && (
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-normal">
                            {sectionSub}
                        </p>
                    )}
                </div>

                {/* Video Testimonials Showcase Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
                    {items.map((item, idx) => {
                        const thumb = getItemThumbnail(item);
                        return (
                            <div
                                key={item.id || idx}
                                className="group relative bg-white dark:bg-[#0d0f17] rounded-3xl border border-slate-200/90 dark:border-white/10 shadow-lg hover:shadow-2xl hover:border-red-500/40 dark:hover:border-red-500/40 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                            >
                                {/* Video Thumbnail Area (Clickable) */}
                                <div
                                    onClick={() => handlePlayItem(item)}
                                    className="relative aspect-video w-full overflow-hidden bg-slate-950 cursor-pointer group/thumb"
                                >
                                    <img
                                        src={thumb}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.src = 'https://placehold.co/640x360/0f172a/38bdf8?text=Video+Review';
                                        }}
                                    />

                                    {/* Cinematic Vignette Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40 group-hover/thumb:from-black/80 transition-colors" />

                                    {/* Top Overlay Badges */}
                                    <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between z-10">
                                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-bold shadow-sm">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                            <span>Verified Student</span>
                                        </div>

                                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/30 text-amber-400 text-xs font-black shadow-sm">
                                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                            <span>5.0</span>
                                        </div>
                                    </div>

                                    {/* Center Glowing Play Button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-xl shadow-red-600/40 group-hover/thumb:scale-115 group-hover/thumb:bg-red-500 transition-all duration-300 ring-4 ring-white/30 backdrop-blur-xs">
                                            <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-white ml-1 group-hover/thumb:scale-110 transition-transform" />
                                        </div>
                                    </div>

                                    {/* Bottom duration / watch indicator */}
                                    <div className="absolute bottom-3 right-3.5 z-10">
                                        <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-[11px] font-bold text-white flex items-center gap-1">
                                            <Video className="w-3 h-3 text-red-400" />
                                            <span>Watch Video</span>
                                        </span>
                                    </div>
                                </div>

                                {/* Card Details & Review Content */}
                                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                                    <div className="space-y-3">
                                        {/* Review Quote */}
                                        {item.quote && (
                                            <div className="relative">
                                                <Quote className="w-6 h-6 text-red-500/20 absolute -top-1.5 -left-1 pointer-events-none" />
                                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic pl-5">
                                                    "{item.quote}"
                                                </p>
                                            </div>
                                        )}

                                        {/* Star rating row */}
                                        <div className="flex items-center gap-1 text-amber-400 pt-1">
                                            {[...Array(item.rating || 5)].map((_, sIdx) => (
                                                <Star key={sIdx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                            ))}
                                            <span className="text-[11px] font-bold text-slate-400 ml-1.5">
                                                Verified Course Review
                                            </span>
                                        </div>
                                    </div>

                                    {/* Student Info & Watch Button */}
                                    <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-red-600 to-rose-700 text-white flex items-center justify-center font-black text-sm shadow-md shrink-0 ring-2 ring-white dark:ring-[#0d0f17]">
                                                {item.name.charAt(0)}
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="font-black text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-rose-400 transition-colors truncate">
                                                    {item.name}
                                                </h3>
                                                {item.role && (
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate mt-0.5">
                                                        {item.role}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => handlePlayItem(item)}
                                            className="shrink-0 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-red-600/25 transition-all duration-200 cursor-pointer active:scale-95"
                                        >
                                            <Play className="w-3.5 h-3.5 fill-white" />
                                            <span className="hidden xs:inline">Play</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Video Lightbox Popup Modal */}
            {popupVideoId && (
                <div
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
                    onClick={() => setPopupVideoId(null)}
                >
                    <div
                        className="relative max-w-4xl w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-black"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={() => setPopupVideoId(null)}
                            aria-label="Close Video"
                            className="absolute top-3.5 right-3.5 z-20 p-2.5 rounded-full bg-black/70 hover:bg-red-600 text-white transition-colors cursor-pointer border border-white/20 backdrop-blur-md"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* YouTube Embed Iframe */}
                        <iframe
                            className="w-full h-full"
                            src={`https://www.youtube-nocookie.com/embed/${popupVideoId}?autoplay=1&rel=0&modestbranding=1`}
                            title="YouTube video testimonial"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
        </section>
    );
};
