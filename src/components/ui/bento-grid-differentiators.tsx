"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    FileText,
    Zap,
    Languages,
    Palette,
    BarChart3,
    Shield
} from "lucide-react"

// Animation 1: Report Generation Visualization
function ReportGenerator() {
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) return 0
                return prev + 20
            })
        }, 600)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="relative w-24 h-32">
                {/* Document outline */}
                <div className="absolute inset-0 border-2 border-primary/60 rounded-lg shadow-sm" />

                {/* Progress lines */}
                <motion.div
                    className="absolute top-4 left-3 right-3 h-1.5 bg-muted rounded-full overflow-hidden"
                >
                    <motion.div
                        className="h-full bg-primary rounded-full shadow-sm"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </motion.div>
                <motion.div
                    className="absolute top-8 left-3 right-3 h-1.5 bg-muted rounded-full overflow-hidden"
                >
                    <motion.div
                        className="h-full bg-primary rounded-full shadow-sm"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(0, progress - 20)}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </motion.div>
                <motion.div
                    className="absolute top-12 left-3 right-3 h-1.5 bg-muted rounded-full overflow-hidden"
                >
                    <motion.div
                        className="h-full bg-primary rounded-full shadow-sm"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(0, progress - 40)}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </motion.div>
            </div>
            <span className="text-sm text-muted-foreground font-medium">Auto-generating...</span>
        </div>
    )
}

// Animation 2: Multi-language Switcher (English and Hindi only - 3 letters)
function LanguageSwitcher() {
    const [currentLang, setCurrentLang] = useState(0)
    const languages = ["ENG", "हिन्दी"] // English (3 letters), Hindi (full)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentLang((prev) => (prev + 1) % languages.length)
        }, 2000)
        return () => clearInterval(interval)
    }, [languages.length])

    return (
        <div className="flex items-center justify-center h-full">
            <div className="relative h-20 w-32 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.span
                        key={currentLang}
                        className="text-4xl font-bold text-primary absolute"
                        initial={{ y: 20, opacity: 0, filter: "blur(5px)" }}
                        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        exit={{ y: -20, opacity: 0, filter: "blur(5px)" }}
                        transition={{ duration: 0.4 }}
                    >
                        {languages[currentLang]}
                    </motion.span>
                </AnimatePresence>
            </div>
        </div>
    )
}

// Animation 3: Speed Indicator
function SpeedIndicator() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const timeout = setTimeout(() => setLoading(false), 500)
        const reset = setInterval(() => {
            setLoading(true)
            setTimeout(() => setLoading(false), 500)
        }, 3000)
        return () => {
            clearTimeout(timeout)
            clearInterval(reset)
        }
    }, [])

    return (
        <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="h-10 flex items-center justify-center overflow-hidden relative w-full">
                <AnimatePresence mode="wait">
                    {loading ? (
                        <motion.div
                            key="loader"
                            className="h-8 w-24 bg-muted rounded"
                            initial={{ opacity: 0.5 }}
                            animate={{ opacity: [0.4, 0.7, 0.4] }}
                            exit={{ opacity: 0, y: -20, position: 'absolute' }}
                            transition={{ duration: 1, repeat: Infinity }}
                        />
                    ) : (
                        <motion.span
                            key="text"
                            initial={{ y: 20, opacity: 0, filter: "blur(5px)" }}
                            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                            className="text-3xl md:text-4xl font-sans font-bold text-primary"
                        >
                            Fast
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>
            <span className="text-sm text-muted-foreground font-medium">API Response</span>
            <div className="w-full max-w-[120px] h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: loading ? 0 : "100%" }}
                    transition={{ type: "spring", stiffness: 100, damping: 15, mass: 1 }}
                />
            </div>
        </div>
    )
}

// Animation 4: Data Visualization Bars
function DataVisualization() {
    const [bars] = useState([
        { id: 1, height: 60 },
        { id: 2, height: 85 },
        { id: 3, height: 45 },
        { id: 4, height: 95 },
    ])

    return (
        <div className="flex items-end justify-center h-full gap-3 px-8">
            {bars.map((bar, i) => (
                <motion.div
                    key={bar.id}
                    className="w-8 bg-gradient-to-t from-primary via-primary/80 to-primary/50 rounded-t-lg shadow-sm"
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.height}%` }}
                    transition={{
                        duration: 0.8,
                        delay: i * 0.1,
                        repeat: Infinity,
                        repeatType: "reverse",
                        repeatDelay: 2,
                    }}
                />
            ))}
        </div>
    )
}

// Animation 5: White-label Customization
function WhiteLabelDemo() {
    const [colorIndex, setColorIndex] = useState(0)
    const colors = [
        "bg-blue-500",
        "bg-purple-500",
        "bg-green-500",
        "bg-orange-500",
    ]

    useEffect(() => {
        const interval = setInterval(() => {
            setColorIndex((prev) => (prev + 1) % colors.length)
        }, 1500)
        return () => clearInterval(interval)
    }, [colors.length])

    return (
        <div className="flex items-center justify-center h-full gap-3">
            <motion.div
                className={`w-16 h-20 ${colors[colorIndex]} rounded-lg shadow-lg`}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            />
            <div className="flex flex-col gap-2">
                <div className="w-12 h-2 bg-foreground/40 rounded" />
                <div className="w-16 h-2 bg-foreground/30 rounded" />
                <div className="w-10 h-2 bg-foreground/30 rounded" />
            </div>
        </div>
    )
}

// Animation 6: Security Shield
function SecurityShield() {
    const [pulseScale, setPulseScale] = useState(1)

    useEffect(() => {
        const interval = setInterval(() => {
            setPulseScale((prev) => (prev === 1 ? 1.2 : 1))
        }, 2000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="flex items-center justify-center h-full relative">
            <motion.div
                className="absolute w-20 h-20 border-2 border-primary/30 rounded-full"
                animate={{ scale: pulseScale, opacity: pulseScale === 1 ? 0.4 : 0 }}
                transition={{ duration: 1 }}
            />
            <Shield className="w-16 h-16 text-primary z-10" />
        </div>
    )
}

export default function BentoGridDifferentiators() {
    return (
        <section className="bg-background px-6 py-24 min-h-screen flex items-center justify-center">
            <div className="max-w-7xl w-full mx-auto">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                        What makes us different
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Innovative features designed for modern diagnostic labs.
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 auto-rows-[200px]">

                    {/* 1. Auto Report Generation - Tall (2x2) */}
                    <motion.div
                        className="md:col-span-2 md:row-span-2 bg-card/50 backdrop-blur-sm border-2 border-border/50 rounded-2xl p-8 flex flex-col hover:border-primary/60 hover:shadow-xl hover:bg-card/80 transition-all duration-300 cursor-pointer overflow-hidden group"
                        initial={{ opacity: 0.01, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        <div className="flex-1">
                            <ReportGenerator />
                        </div>
                        <div className="mt-4">
                            <h3 className="font-display text-xl text-foreground font-bold flex items-center gap-2">
                                <FileText className="w-5 h-5 text-primary" />
                                Auto-Generation
                            </h3>
                            <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                                Intelligent report creation from your lab data.
                            </p>
                        </div>
                    </motion.div>

                    {/* 2. Multi-language - Standard (2x1) */}
                    <motion.div
                        className="md:col-span-2 bg-card/50 backdrop-blur-sm border-2 border-border/50 rounded-2xl p-8 flex flex-col hover:border-primary/60 hover:shadow-xl hover:bg-card/80 transition-all duration-300 cursor-pointer overflow-hidden"
                        initial={{ opacity: 0.01, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
                    >
                        <div className="flex-1">
                            <LanguageSwitcher />
                        </div>
                        <div className="mt-4">
                            <h3 className="font-display text-xl text-foreground font-bold flex items-center gap-2">
                                <Languages className="w-5 h-5 text-primary" />
                                Multi-language
                            </h3>
                            <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                                English and Hindi language support.
                            </p>
                        </div>
                    </motion.div>

                    {/* 3. Speed - Tall (2x2) */}
                    <motion.div
                        className="md:col-span-2 md:row-span-2 bg-card/50 backdrop-blur-sm border-2 border-border/50 rounded-2xl p-6 flex flex-col hover:border-primary/60 hover:shadow-xl hover:bg-card/80 transition-all duration-300 cursor-pointer overflow-hidden"
                        initial={{ opacity: 0.01, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
                    >
                        <div className="flex-1 flex items-center justify-center">
                            <SpeedIndicator />
                        </div>
                        <div className="mt-auto">
                            <h3 className="font-display text-xl text-foreground font-bold flex items-center gap-2">
                                <Zap className="w-5 h-5 text-primary" />
                                Quick Processing
                            </h3>
                            <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                                Rapid API integration and data processing.
                            </p>
                        </div>
                    </motion.div>

                    {/* 4. Data Visualization - Standard (2x1) */}
                    <motion.div
                        className="md:col-span-2 bg-card/50 backdrop-blur-sm border-2 border-border/50 rounded-2xl p-8 flex flex-col hover:border-primary/60 hover:shadow-xl hover:bg-card/80 transition-all duration-300 cursor-pointer overflow-hidden"
                        initial={{ opacity: 0.01, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
                    >
                        <div className="flex-1">
                            <DataVisualization />
                        </div>
                        <div className="mt-4">
                            <h3 className="font-display text-xl text-foreground font-bold flex items-center gap-2">
                                <BarChart3 className="w-5 h-5 text-primary" />
                                Rich Visualizations
                            </h3>
                            <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                                Charts, graphs, and interactive diagrams.
                            </p>
                        </div>
                    </motion.div>

                    {/* 5. White-label - Wide (3x1) */}
                    <motion.div
                        className="md:col-span-3 bg-card/50 backdrop-blur-sm border-2 border-border/50 rounded-2xl p-8 flex flex-col hover:border-primary/60 hover:shadow-xl hover:bg-card/80 transition-all duration-300 cursor-pointer overflow-hidden"
                        initial={{ opacity: 0.01, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
                    >
                        <div className="flex-1">
                            <WhiteLabelDemo />
                        </div>
                        <div className="mt-4">
                            <h3 className="font-display text-xl text-foreground font-bold flex items-center gap-2">
                                <Palette className="w-5 h-5 text-primary" />
                                Customizable Branding
                            </h3>
                            <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                                Tailor colors, logos, and layouts to your lab&apos;s identity.
                            </p>
                        </div>
                    </motion.div>

                    {/* 6. Security - Wide (3x1) */}
                    <motion.div
                        className="md:col-span-3 bg-card/50 backdrop-blur-sm border-2 border-border/50 rounded-2xl p-8 flex flex-col hover:border-primary/60 hover:shadow-xl hover:bg-card/80 transition-all duration-300 cursor-pointer overflow-hidden"
                        initial={{ opacity: 0.01, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
                    >
                        <div className="flex-1 flex items-center justify-center">
                            <SecurityShield />
                        </div>
                        <div className="mt-4">
                            <h3 className="font-display text-xl text-foreground font-bold flex items-center gap-2">
                                <Shield className="w-5 h-5 text-primary" />
                                Secure & Compliant
                            </h3>
                            <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                                Data protection with industry-standard security practices.
                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
