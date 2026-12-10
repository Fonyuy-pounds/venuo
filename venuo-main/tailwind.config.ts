import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
        // If you have a packages/ui folder:
        "../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            fontFamily: {
                sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
                display: ["var(--font-bricolage)", "system-ui", "sans-serif"],
            },
            colors: {
                border: "hsl(var(--border))",
                "border-strong": "hsl(var(--border-strong))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                surface: {
                    DEFAULT: "hsl(var(--surface))",
                    elevated: "hsl(var(--surface-elevated))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    hover: "hsl(var(--primary-hover))",
                    active: "hsl(var(--primary-active))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                success: {
                    DEFAULT: "hsl(var(--success))",
                    foreground: "hsl(var(--success-foreground))",
                },
                warning: {
                    DEFAULT: "hsl(var(--warning))",
                    foreground: "hsl(var(--warning-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                info: {
                    DEFAULT: "hsl(var(--info))",
                    foreground: "hsl(var(--info-foreground))",
                },
                // Status tokens
                "status-valid": "hsl(var(--status-valid))",
                "status-valid-bg": "hsl(var(--status-valid-bg))",
                "status-invalid": "hsl(var(--status-invalid))",
                "status-invalid-bg": "hsl(var(--status-invalid-bg))",
                "status-already-scanned": "hsl(var(--status-already-scanned))",
                "status-already-scanned-bg": "hsl(var(--status-already-scanned-bg))",
                "status-pending": "hsl(var(--status-pending))",
                "status-pending-bg": "hsl(var(--status-pending-bg))",
                "status-expired": "hsl(var(--status-expired))",
                "status-expired-bg": "hsl(var(--status-expired-bg))",
                "status-sold-out": "hsl(var(--status-sold-out))",
                "status-sold-out-bg": "hsl(var(--status-sold-out-bg))",
                "status-cancelled": "hsl(var(--status-cancelled))",
                "status-cancelled-bg": "hsl(var(--status-cancelled-bg))",
                // QR tokens
                "qr-foreground": "hsl(var(--qr-foreground))",
                "qr-background": "hsl(var(--qr-background))",
            },
            borderRadius: {
                control: "var(--radius-control)",
                card: "var(--radius-card)",
                sheet: "var(--radius-sheet)",
            },
            boxShadow: {
                sm: "var(--shadow-sm)",
                md: "var(--shadow-md)",
                lg: "var(--shadow-lg)",
            },
            backgroundImage: {
                "hero-cinematic": "var(--gradient-hero-cinematic)",
                "scrim-image": "var(--scrim-image)",
            },
            keyframes: {
                "fade-up": {
                    from: { opacity: "0", transform: "translateY(10px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
            },
            animation: {
                "fade-up": "fade-up var(--duration-slow) var(--ease-enter) both",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};

export default config;