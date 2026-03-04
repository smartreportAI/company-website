"use client";
import { Footer } from "@/components/ui/footer";
import {
    Twitter,
    Linkedin,
    Github,
    Mail,
    FileText,
} from "lucide-react";

const socialLinks = [
    {
        icon: <Twitter className="w-6 h-6" />,
        href: "",
        label: "Twitter",
    },
    {
        icon: <Linkedin className="w-6 h-6" />,
        href: "",
        label: "LinkedIn",
    },
    {
        icon: <Github className="w-6 h-6" />,
        href: "",
        label: "GitHub",
    },
    {
        icon: <Mail className="w-6 h-6" />,
        href: "",
        label: "Email",
    },
];

const navLinks = [
    { label: "Parse PDF", href: "#upload-pdf" },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
];

export default function FooterSection() {
    return (
        <Footer
            brandName="ReportForge"
            brandDescription="AI-powered lab reports that patients understand and clinicians trust. Transform complex medical data into clear, actionable insights."
            socialLinks={socialLinks}
            navLinks={navLinks}
            creatorName="Your Company"
            creatorUrl=""
            brandIcon={<FileText className="w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14 text-primary-foreground drop-shadow-lg" />}
        />
    );
}
