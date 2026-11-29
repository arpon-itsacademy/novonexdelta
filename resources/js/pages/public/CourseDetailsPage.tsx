import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { apiClient, formatBDT, getImageUrl } from '../../api/client';
import { Course } from '../../types';
import { MathView } from '../../components/shared/MathView';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import {
    BookOpen,
    Users,
    Clock,
    PlayCircle,
    CheckCircle2,
    Lock,
    Unlock,
    Sparkles,
    ChevronDown,
    ChevronUp,
    ShieldCheck,
    ArrowRight,
    GraduationCap,
    FileText,
    ExternalLink,
    X,
    ShoppingCart,
    ChevronRight,
    Calendar,
    Award
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { PagePreloader } from '../../components/shared/PagePreloader';

const DEFAULT_FEATURES = [
    'Full HD interactive video lectures & notes',
    'Downloadable practice sheets & model question papers',
    'Dedicated Q&A doubt-solving support with instructors',
    'Lifetime course access on desktop, tablet, and mobile',
];

export const CourseDetailsPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { t, language } = useLanguage();
    const { addToCart, isInCart } = useCart();

    const [course, setCourse] = useState<Course | null>(null);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [accessKey, setAccessKey] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [openSections, setOpenSections] = useState<Record<number, boolean>>({});
    const [enrollingFree, setEnrollingFree] = useState(false);
    const [copiedCoupon, setCopiedCoupon] = useState(false);
    const [showHowToBuyModal, setShowHowToBuyModal] = useState(false);

    // Live countdown timer state
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        if (!course?.show_coupon_timer || !course?.discount_deadline) {
            setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            return;
        }

        const updateTimer = () => {
            const diff = new Date(course.discount_deadline).getTime() - new Date().getTime();
            if (diff > 0) {
                setTimeLeft({
                    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((diff / 1000 / 60) % 60),
                    seconds: Math.floor((diff / 1000) % 60),
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, [course?.discount_deadline, course?.show_coupon_timer]);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const { data } = await apiClient.get(`/courses/${slug}`);
                setCourse(data.course);
                setIsEnrolled(data.is_enrolled || false);
                setAccessKey(data.access_key || null);
                // Expand all sections by default
                if (data.course?.sections) {
                    const expanded: Record<number, boolean> = {};
                    data.course.sections.forEach((s: any) => {
                        expanded[s.id] = true;
                    });
                    setOpenSections(expanded);
                }
            } catch {
                navigate('/courses');
            } finally {
                setLoading(false);
            }
        };
        fetchCourse();
    }, [slug, navigate]);

    const toggleSection = (id: number) => {
        setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleFreeEnroll = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        if (!course) return;

        setEnrollingFree(true);
        try {
            await apiClient.post(`/courses/${course.id}/enroll-free`);
            setIsEnrolled(true);
            const firstLesson = course.sections?.[0]?.lessons?.[0];
            if (firstLesson) {
                navigate(`/learning/${course.id}/lessons/${firstLesson.id}`);
            } else {
                navigate('/student/my-courses');
            }
        } catch (err: any) {
            alert(err.response?.data?.message || 'Enrollment failed.');
        } finally {
            setEnrollingFree(false);
        }
    };

    if (loading) {
        return <PagePreloader title="Loading course details..." />;
    }

    if (!course) return null;

    const allInstructors: any[] = (course.instructors && course.instructors.length > 0)
        ? course.instructors
        : (course.instructor ? [course.instructor] : []);

    const firstLessonId = course.sections?.[0]?.lessons?.[0]?.id;
    const totalEnrolled = (course.fake_enrollment_count || 0) + (course.enrollments_count || 0);
    const courseFeatures = (course.features && course.features.length > 0) ? course.features : DEFAULT_FEATURES;

    const effectivePrice = course.sale_price !== null && course.sale_price !== undefined && Number(course.sale_price) < Number(course.price)
        ? Number(course.sale_price)
        : (course.effective_price ?? Number(course.price));
    const hasDiscount = course.sale_price !== null && course.sale_price !== undefined && Number(course.sale_price) < Number(course.price);
    const promoCoupon = course.coupon_code || '';
    const discountAmount = hasDiscount ? Math.round(Number(course.price) - Number(course.sale_price)) : 0;
    const discountText = course.coupon_discount_text || (discountAmount > 0 ? `৳${discountAmount} OFF` : '');

    const handleApplyCoupon = () => {
        if (promoCoupon && navigator.clipboard) {
            navigator.clipboard.writeText(promoCoupon);
        }
        setCopiedCoupon(true);
        setTimeout(() => setCopiedCoupon(false), 2500);
        addToCart(course);
    };

    return (
        <div className="min-h-screen pb-24 relative overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#07080c] dark:text-slate-100 transition-colors duration-200">
            {/* Ambient Background Glow Elements matching homepage */}
            <div className="absolute top-10 left-1/3 -translate-x-1/2 w-[650px] h-[350px] bg-red-600/5 dark:bg-red-600/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute top-80 right-1/4 w-[450px] h-[300px] bg-sky-500/5 dark:bg-sky-500/10 blur-[130px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 relative z-10 space-y-8">
                
                {/* 1. Breadcrumb Navigation */}
                <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    <Link to="/courses" className="hover:text-slate-900 dark:hover:text-white transition-colors">Courses</Link>
                    {course.category && (
                        <>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                            <Link 
                                to={`/courses?category=${encodeURIComponent(course.category.slug)}`}
                                className="hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                {course.category.name}
                            </Link>
                        </>
                    )}
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-slate-900 dark:text-slate-200 font-bold truncate max-w-[200px] sm:max-w-xs">
                        {course.title}
                    </span>
                </nav>

                {/* 2. Main 2-Column Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    
                    {/* Left Column (Span 8): Header Info, Overview, Curriculum, Instructors */}
                    <div className="lg:col-span-8 space-y-8">
                        
                        {/* Course Hero Intro Block (Seamless - No Black Bar) */}
                        <div className="space-y-4">
                            {/* Badges Row */}
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-black uppercase tracking-wider shadow-xs">
                                    <Sparkles className="w-3.5 h-3.5 fill-current" />
                                    <span>{course.category?.name || 'Academic Batch'}</span>
                                </span>

                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold shadow-xs">
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                    <span>Comprehensive Syllabus</span>
                                </span>
                            </div>

                            {/* Main Course Title */}
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                                {course.title}
                            </h1>

                            {/* Short Description */}
                            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                {course.short_description || 'Special online course prepared strictly in accordance with complete syllabus and examination standards.'}
                            </p>

                            {/* Quick Stats & Instructors Row */}
                            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 border-t border-slate-200/80 dark:border-white/10">
                                <span className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                                    <BookOpen className="w-4 h-4 text-red-600 dark:text-rose-400" />
                                    {course.lessons_count || 0} Lessons
                                </span>
                                
                                <span className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                                    <Users className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                                    {totalEnrolled} Enrolled Learners
                                </span>

                                {allInstructors.length > 0 && (
                                    <div className="flex items-center gap-2 sm:border-l sm:border-slate-200 sm:dark:border-white/10 sm:pl-5">
                                        <div className="flex -space-x-2 overflow-hidden">
                                            {allInstructors.slice(0, 3).map((inst: any) => {
                                                const p = inst.photo_url || inst.teacher_profile?.photo_url || inst.teacherProfile?.photo_url;
                                                return p ? (
                                                    <img
                                                        key={inst.id}
                                                        src={getImageUrl(p)}
                                                        alt={inst.name}
                                                        className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-[#07080c] object-cover object-top"
                                                    />
                                                ) : (
                                                    <div
                                                        key={inst.id}
                                                        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-rose-700 text-[10px] font-bold text-white ring-2 ring-white dark:ring-[#07080c]"
                                                    >
                                                        {inst.name.charAt(0).toUpperCase()}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                                            Instructors: <strong className="text-slate-900 dark:text-white font-bold">{allInstructors.map((i: any) => i.name).join(', ')}</strong>
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Course Overview Card */}
                        <div className="bg-white/90 dark:bg-[#0d0e14]/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/10 shadow-sm space-y-4 transition-colors">
                            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-white/10">
                                <div className="w-8 h-8 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center font-bold">
                                    <FileText className="w-4 h-4" />
                                </div>
                                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                                    Course Details & Overview
                                </h2>
                            </div>
                            
                            {course.description ? (
                                <MathView
                                    content={course.description}
                                    className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans"
                                />
                            ) : (
                                <p className="text-sm text-slate-400 italic">Detailed course content will be published soon.</p>
                            )}
                        </div>

                        {/* Course Curriculum & Syllabus Accordion */}
                        <div className="bg-white/90 dark:bg-[#0d0e14]/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/10 shadow-sm space-y-5 transition-colors">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 dark:border-white/10 gap-2">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
                                        <BookOpen className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                                            Curriculum & Syllabus
                                        </h2>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {course.sections?.length || 0} Sections • {course.lessons_count || 0} Total Classes
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const allOpen = Object.values(openSections).every(Boolean);
                                        const next: Record<number, boolean> = {};
                                        course.sections?.forEach((s: any) => {
                                            next[s.id] = !allOpen;
                                        });
                                        setOpenSections(next);
                                    }}
                                    className="text-xs font-bold text-red-600 dark:text-rose-400 hover:underline cursor-pointer self-start sm:self-auto"
                                >
                                    {Object.values(openSections).every(Boolean) ? 'Collapse All' : 'Expand All'}
                                </button>
                            </div>

                            <div className="space-y-3">
                                {course.sections && course.sections.length > 0 ? (
                                    course.sections.map((section, sIndex) => {
                                        const isOpen = openSections[section.id];
                                        return (
                                            <div
                                                key={section.id}
                                                className="border border-slate-200/90 dark:border-white/10 rounded-2xl overflow-hidden bg-slate-50/50 dark:bg-white/[0.02] transition-colors"
                                            >
                                                <button
                                                    onClick={() => toggleSection(section.id)}
                                                    className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-100/60 dark:hover:bg-white/5 transition-colors cursor-pointer"
                                                >
                                                    <div>
                                                        <span className="text-[10px] font-black uppercase tracking-wider text-red-600 dark:text-rose-400 block mb-0.5">
                                                            Module 0{sIndex + 1}
                                                        </span>
                                                        <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                                                            {section.title}
                                                        </h4>
                                                    </div>
                                                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                                                        <span>{section.lessons?.length || 0} Classes</span>
                                                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                                    </div>
                                                </button>

                                                {isOpen && (
                                                    <div className="divide-y divide-slate-100 dark:divide-white/5 bg-white dark:bg-[#0d0e14]/50 border-t border-slate-100 dark:border-white/10">
                                                        {section.lessons?.map((lesson, lIndex) => {
                                                            const isTeacherOrAdmin = Boolean(user && (user.role === 'admin' || (user.role === 'teacher' && course?.instructors?.some((i: any) => i.id === user.id))));
                                                            const isPurchased = Boolean(isEnrolled || isTeacherOrAdmin);
                                                            const canAccess = Boolean(isPurchased || lesson.is_preview);
                                                            const lessonUrl = `/learning/${course.id}/lessons/${lesson.id}`;

                                                            if (canAccess) {
                                                                return (
                                                                    <Link
                                                                        key={lesson.id}
                                                                        to={lessonUrl}
                                                                        className="px-5 py-3.5 flex items-center justify-between hover:bg-red-500/5 transition-colors text-xs sm:text-sm group cursor-pointer"
                                                                    >
                                                                        <div className="flex items-center gap-3 min-w-0">
                                                                            {isPurchased ? (
                                                                                <Unlock className="w-4 h-4 text-emerald-500 shrink-0 group-hover:scale-110 transition-transform" />
                                                                            ) : (
                                                                                <PlayCircle className="w-4 h-4 text-red-600 dark:text-rose-400 shrink-0 group-hover:scale-110 transition-transform" />
                                                                            )}
                                                                            <span className="text-slate-800 dark:text-slate-200 font-medium group-hover:text-red-600 dark:group-hover:text-rose-400 transition-colors truncate">
                                                                                Class {lIndex + 1}: {lesson.title}
                                                                            </span>
                                                                        </div>

                                                                        <div className="flex items-center gap-3 shrink-0">
                                                                            {lesson.is_preview && !isPurchased ? (
                                                                                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
                                                                                    <PlayCircle className="w-3 h-3" /> Free Preview
                                                                                </span>
                                                                            ) : (
                                                                                <span className="text-xs font-bold text-red-600 dark:text-rose-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                                                                                    <span>Watch</span>
                                                                                    <ArrowRight className="w-3 h-3" />
                                                                                </span>
                                                                            )}
                                                                            <span className="text-xs text-slate-400 font-mono">
                                                                                {lesson.duration_minutes}m
                                                                            </span>
                                                                        </div>
                                                                    </Link>
                                                                );
                                                            }

                                                            return (
                                                                <div
                                                                    key={lesson.id}
                                                                    onClick={() => {
                                                                        const enrollCard = document.getElementById('enroll-section-card');
                                                                        if (enrollCard) {
                                                                            enrollCard.scrollIntoView({ behavior: 'smooth' });
                                                                        }
                                                                    }}
                                                                    className="px-5 py-3.5 flex items-center justify-between text-xs sm:text-sm cursor-not-allowed opacity-75 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                                                                    title="Enroll in this course to unlock this class"
                                                                >
                                                                    <div className="flex items-center gap-3 min-w-0">
                                                                        <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                                                                        <span className="text-slate-500 dark:text-slate-400 font-medium truncate">
                                                                            Class {lIndex + 1}: {lesson.title}
                                                                        </span>
                                                                    </div>

                                                                    <div className="flex items-center gap-3 shrink-0">
                                                                        <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                                                                            <Lock className="w-3 h-3" /> Locked
                                                                        </span>
                                                                        <span className="text-xs text-slate-400 font-mono">
                                                                            {lesson.duration_minutes}m
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })
                                ) : (
                                    <p className="text-sm text-slate-400 text-center py-6">
                                        Curriculum for this course will be published soon.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Course Instructors Card */}
                        <div className="bg-white/90 dark:bg-[#0d0e14]/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/10 shadow-sm space-y-5 transition-colors">
                            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-white/10">
                                <div className="w-8 h-8 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center font-bold">
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                                    Course Instructors & Mentors
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {allInstructors.length > 0 ? (
                                    allInstructors.map((teacher: any) => {
                                        const rawPhoto = teacher.photo_url 
                                            || teacher.teacher_profile?.photo_url 
                                            || teacher.teacherProfile?.photo_url 
                                            || teacher.photo 
                                            || teacher.avatar;
                                        const photoSrc = rawPhoto ? getImageUrl(rawPhoto) : '';
                                        const designation = teacher.designation 
                                            || teacher.teacher_profile?.designation 
                                            || teacher.teacherProfile?.designation 
                                            || 'Online Mentor & Educator';
                                        const institution = teacher.institution 
                                            || teacher.teacher_profile?.institution 
                                            || teacher.teacherProfile?.institution;

                                        return (
                                            <div 
                                                key={teacher.id} 
                                                className="p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 hover:border-red-500/40 hover:shadow-md transition-all flex items-center gap-4 group"
                                            >
                                                {/* Teacher Avatar with rounded frame */}
                                                <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden shrink-0 bg-gradient-to-tr from-red-600 to-rose-700 p-0.5 shadow-md shadow-red-600/20 group-hover:scale-105 transition-transform">
                                                    {photoSrc ? (
                                                        <img
                                                            src={photoSrc}
                                                            alt={teacher.name}
                                                            className="w-full h-full object-cover object-top rounded-[14px] bg-slate-200"
                                                            onError={(e) => {
                                                                (e.currentTarget as HTMLElement).style.display = 'none';
                                                                const fallback = e.currentTarget.parentElement?.querySelector('.teacher-fallback-avatar') as HTMLElement;
                                                                if (fallback) fallback.style.display = 'flex';
                                                            }}
                                                        />
                                                    ) : null}
                                                    <div className={`teacher-fallback-avatar w-full h-full ${photoSrc ? 'hidden' : 'flex'} items-center justify-center rounded-[14px] bg-gradient-to-tr from-red-600 to-rose-700 text-white font-black text-xl`}>
                                                        {teacher.name ? teacher.name.charAt(0).toUpperCase() : 'T'}
                                                    </div>
                                                </div>

                                                {/* Teacher Info */}
                                                <div className="min-w-0 flex-1">
                                                    <Link 
                                                        to={`/instructors/${teacher.id}`}
                                                        className="font-black text-slate-900 dark:text-white text-sm sm:text-base hover:text-red-600 dark:hover:text-rose-400 transition-colors line-clamp-1 block cursor-pointer"
                                                    >
                                                        {teacher.name}
                                                    </Link>
                                                    <p className="text-xs text-red-600 dark:text-rose-400 font-bold mt-0.5 line-clamp-1">
                                                        {designation}
                                                    </p>
                                                    {institution && (
                                                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5 line-clamp-1">
                                                            {institution}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-red-600 to-rose-700 text-white flex items-center justify-center font-black text-xl shadow-md shrink-0">
                                            R
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">NovoNex Expert Faculty</h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Experienced Academic & Admission Mentors</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>

                    {/* Right Column (Span 4): Sticky Enrollment Card */}
                    <div className="lg:col-span-4 sticky top-24">
                        <div 
                            id="enroll-section-card" 
                            className="bg-white/95 dark:bg-[#0d0e14]/95 backdrop-blur-2xl rounded-[32px] border border-slate-200/90 dark:border-white/10 shadow-2xl p-5 sm:p-6 space-y-5 transition-all"
                        >
                            {/* Course Thumbnail */}
                            <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden -mx-1 -mt-1 relative group shadow-inner">
                                {(course.thumbnail || (course as any).thumbnail_url) ? (
                                    <img 
                                        src={getImageUrl(course.thumbnail || (course as any).thumbnail_url)} 
                                        alt={course.title} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                                        onError={(e) => {
                                            (e.currentTarget as HTMLElement).style.display = 'none';
                                            const fallback = e.currentTarget.parentElement?.querySelector('.course-fallback-img') as HTMLElement;
                                            if (fallback) fallback.style.display = 'flex';
                                        }}
                                    />
                                ) : null}
                                <div className={`course-fallback-img w-full h-full ${(course.thumbnail || (course as any).thumbnail_url) ? 'hidden' : 'flex'} items-center justify-center text-white bg-slate-900`}>
                                    <BookOpen className="w-12 h-12 text-rose-500 opacity-60" />
                                </div>
                            </div>

                            {/* Admission Count & Class Start Badges */}
                            <div className="grid grid-cols-2 gap-2.5">
                                {/* Enrolled Badge */}
                                <div className="bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-2xl p-3 flex flex-col justify-between shadow-2xs">
                                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-[11px] font-bold">
                                        <Users className="w-3.5 h-3.5 text-sky-500" />
                                        <span>Learners</span>
                                    </div>
                                    <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                                        {totalEnrolled}
                                    </span>
                                </div>

                                {/* Class Start Badge */}
                                <div className="bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-2xl p-3 flex flex-col justify-between shadow-2xs">
                                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-[11px] font-bold">
                                        <Calendar className="w-3.5 h-3.5 text-amber-500" />
                                        <span>Class Starts</span>
                                    </div>
                                    <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate mt-1">
                                        {course.class_starts_at || 'Admission Open'}
                                    </span>
                                </div>
                            </div>

                            {/* Coupon & Live Countdown Timer */}
                            {!isEnrolled && Boolean(course.show_coupon_timer) && (Boolean(promoCoupon) || (Boolean(course.discount_deadline) && (timeLeft.days > 0 || timeLeft.hours > 0 || timeLeft.minutes > 0 || timeLeft.seconds > 0))) && (
                                <div className="border border-dashed border-red-500/40 bg-red-500/5 dark:bg-red-500/10 rounded-2xl p-3.5 space-y-3">
                                    {Boolean(promoCoupon) && (
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="bg-white dark:bg-slate-900 border border-red-500/30 rounded-xl px-3 py-1 font-mono font-black text-red-600 dark:text-rose-400 text-xs sm:text-sm tracking-wide shadow-2xs truncate">
                                                {promoCoupon}
                                            </div>
                                            {Boolean(discountText) && (
                                                <span className="text-xs sm:text-sm font-black text-amber-600 dark:text-amber-400 whitespace-nowrap">
                                                    {discountText}
                                                </span>
                                            )}
                                            <button
                                                type="button"
                                                onClick={handleApplyCoupon}
                                                className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-black shadow-xs transition cursor-pointer whitespace-nowrap"
                                            >
                                                {copiedCoupon ? 'Applied!' : 'Apply'}
                                            </button>
                                        </div>
                                    )}

                                    {/* 4 Countdown Pills */}
                                    {Boolean(course.discount_deadline) && (timeLeft.days > 0 || timeLeft.hours > 0 || timeLeft.minutes > 0 || timeLeft.seconds > 0) && (
                                        <div className="grid grid-cols-4 gap-1.5 text-center">
                                            <div className="bg-white dark:bg-slate-900 rounded-xl py-1.5 px-1 border border-slate-200/80 dark:border-white/10 flex flex-col items-center justify-center">
                                                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">{timeLeft.days}</span>
                                                <span className="text-[10px] font-bold text-red-600 dark:text-rose-400">Days</span>
                                            </div>
                                            <div className="bg-white dark:bg-slate-900 rounded-xl py-1.5 px-1 border border-slate-200/80 dark:border-white/10 flex flex-col items-center justify-center">
                                                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">{timeLeft.hours}</span>
                                                <span className="text-[10px] font-bold text-red-600 dark:text-rose-400">Hours</span>
                                            </div>
                                            <div className="bg-white dark:bg-slate-900 rounded-xl py-1.5 px-1 border border-slate-200/80 dark:border-white/10 flex flex-col items-center justify-center">
                                                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">{timeLeft.minutes}</span>
                                                <span className="text-[10px] font-bold text-red-600 dark:text-rose-400">Mins</span>
                                            </div>
                                            <div className="bg-white dark:bg-slate-900 rounded-xl py-1.5 px-1 border border-slate-200/80 dark:border-white/10 flex flex-col items-center justify-center">
                                                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">{timeLeft.seconds}</span>
                                                <span className="text-[10px] font-bold text-red-600 dark:text-rose-400">Secs</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Price Section */}
                            {isEnrolled ? (
                                <div className="text-center py-2">
                                    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm rounded-full border border-emerald-500/20 shadow-xs">
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span>Enrolled (You have full access)</span>
                                    </span>
                                </div>
                            ) : (
                                <div className="text-center py-1 flex items-baseline justify-center gap-3">
                                    {course.price === 0 ? (
                                        <span className="text-3xl sm:text-4xl font-black text-emerald-600">Free</span>
                                    ) : (
                                        <>
                                            <span className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                                                {formatBDT(effectivePrice)}
                                            </span>
                                            {hasDiscount && (
                                                <span className="text-lg sm:text-xl font-bold text-slate-400 line-through">
                                                    {formatBDT(course.price)}
                                                </span>
                                            )}
                                        </>
                                    )}
                                </div>
                            )}

                            {/* Action CTA Buttons */}
                            <div className="space-y-2.5">
                                {isEnrolled ? (
                                    <Link
                                        to={firstLessonId ? `/learning/${course.id}/lessons/${firstLessonId}` : (user?.role === 'teacher' ? '/teacher/courses' : '/student/my-courses')}
                                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-base sm:text-lg flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/30 transition-all cursor-pointer"
                                    >
                                        <PlayCircle className="w-5 h-5" />
                                        <span>Start Learning</span>
                                    </Link>
                                ) : course.price === 0 ? (
                                    <button
                                        onClick={handleFreeEnroll}
                                        disabled={enrollingFree}
                                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-black text-base sm:text-lg flex items-center justify-center gap-2 shadow-xl shadow-red-600/30 transition-all disabled:opacity-50 cursor-pointer"
                                    >
                                        <Sparkles className="w-5 h-5" />
                                        <span>{enrollingFree ? 'Enrolling...' : 'Start Learning for Free'}</span>
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => addToCart(course)}
                                        className={`w-full py-4 rounded-2xl font-black text-base sm:text-lg flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xl ${
                                            isInCart(course.id)
                                                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-emerald-500/30 hover:from-emerald-500 hover:to-teal-500'
                                                : 'bg-gradient-to-r from-red-600 via-rose-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white shadow-red-600/30 hover:scale-[1.01] active:scale-[0.99]'
                                        }`}
                                    >
                                        <ShoppingCart className="w-5 h-5" />
                                        <span>{isInCart(course.id) ? 'Course in Cart (Open Cart)' : 'Enroll in Course'}</span>
                                    </button>
                                )}

                                {/* Secondary: 'How to Enroll' button */}
                                {!isEnrolled && (
                                    <button
                                        type="button"
                                        onClick={() => setShowHowToBuyModal(true)}
                                        className="w-full py-3.5 px-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                                    >
                                        <PlayCircle className="w-4 h-4 text-red-600 dark:text-rose-400" />
                                        <span>How to Enroll</span>
                                    </button>
                                )}

                                {/* Custom Action Buttons */}
                                {course.action_buttons && course.action_buttons.length > 0 && (
                                    <div className="space-y-2 pt-1">
                                        {course.action_buttons.map((btn) => (
                                            <a
                                                key={btn.id}
                                                href={btn.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full py-3 px-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center gap-2 transition"
                                            >
                                                {btn.type === 'file' ? (
                                                    <FileText className="w-4 h-4 text-slate-400" />
                                                ) : (
                                                    <ExternalLink className="w-4 h-4 text-slate-400" />
                                                )}
                                                <span>{btn.label}</span>
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Features Checklist */}
                            <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-white/10 text-xs text-slate-600 dark:text-slate-400 font-medium">
                                <h4 className="text-[11px] font-black text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                                    What is included in this course:
                                </h4>
                                {courseFeatures.map((feat, idx) => (
                                    <div key={idx} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <span className="leading-tight text-slate-700 dark:text-slate-300">{feat}</span>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>

                </div>
            </div>

            {/* How to Buy / Enroll Modal */}
            {showHowToBuyModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
                    <div className="bg-white dark:bg-[#0d0e14] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10 space-y-4 p-6 relative text-slate-900 dark:text-white">
                        <button
                            type="button"
                            onClick={() => setShowHowToBuyModal(false)}
                            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full transition cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                                <PlayCircle className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 dark:text-white">How to Enroll in this Course?</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Enroll easily in simple steps</p>
                            </div>
                        </div>

                        {course.how_to_buy_url ? (
                            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 shadow-inner">
                                {course.how_to_buy_url.includes('youtube.com') || course.how_to_buy_url.includes('youtu.be') ? (
                                    <iframe
                                        src={
                                            course.how_to_buy_url.includes('embed')
                                                ? course.how_to_buy_url
                                                : course.how_to_buy_url.replace('watch?v=', 'embed/').replace('youtu.be/', 'www.youtube.com/embed/')
                                        }
                                        title="How to buy course"
                                        className="w-full h-full border-0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                ) : (
                                    <video
                                        src={course.how_to_buy_url}
                                        controls
                                        className="w-full h-full object-contain"
                                    />
                                )}
                            </div>
                        ) : (
                            <div className="space-y-2.5 py-1 text-xs">
                                <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
                                    <span className="w-6 h-6 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center shrink-0">1</span>
                                    <p className="text-slate-700 dark:text-slate-300 font-medium">Click the <strong className="text-red-600 dark:text-rose-400">"Enroll in Course"</strong> button to add this course to your cart.</p>
                                </div>
                                {Boolean(course.show_coupon_timer && promoCoupon) && (
                                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
                                        <span className="w-6 h-6 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center shrink-0">2</span>
                                        <p className="text-slate-700 dark:text-slate-300 font-medium">Coupon code <strong className="text-red-600 dark:text-rose-400 font-mono">{promoCoupon}</strong> will automatically apply discount.</p>
                                    </div>
                                )}
                                <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
                                    <span className="w-6 h-6 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center shrink-0">3</span>
                                    <p className="text-slate-700 dark:text-slate-300 font-medium">Complete payment via bKash, Nagad, Rocket, or online card payment.</p>
                                </div>
                                <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
                                    <span className="w-6 h-6 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center shrink-0">4</span>
                                    <p className="text-slate-700 dark:text-slate-300 font-medium">Once payment is completed, the course will immediately appear in your dashboard.</p>
                                </div>
                            </div>
                        )}

                        <div className="pt-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowHowToBuyModal(false);
                                    addToCart(course);
                                }}
                                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                            >
                                <ShoppingCart className="w-4 h-4" />
                                <span>{isInCart(course.id) ? 'Course in Cart (Open Cart)' : 'Enroll Now'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
