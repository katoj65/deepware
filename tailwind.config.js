import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './vendor/laravel/jetstream/**/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.vue',
    ],

    darkMode: 'class',

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
                display: ['"Space Grotesk"', ...defaultTheme.fontFamily.sans],
                body: ['Inter', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                void: '#020207',
                space: {
                    950: '#03040a',
                    900: '#05060f',
                    850: '#080a17',
                    800: '#0a0e1f',
                    700: '#10152b',
                    600: '#171d38',
                },
                aurora: {
                    blue: '#3b6bff',
                    cyan: '#22e2f5',
                    indigo: '#6c5cff',
                    purple: '#b24bff',
                },
            },
            boxShadow: {
                glow: '0 0 80px -20px rgba(59, 107, 255, 0.45)',
                'glow-cyan': '0 0 80px -20px rgba(34, 226, 245, 0.4)',
                glass: '0 8px 40px rgba(0,0,0,0.45)',
            },
            keyframes: {
                aurora: {
                    '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)', opacity: '0.55' },
                    '50%': { transform: 'translate3d(2%, -3%, 0) scale(1.08)', opacity: '0.8' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
                    '50%': { transform: 'translateY(-16px) rotate(1deg)' },
                },
                'float-slow': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-24px)' },
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
                    '50%': { opacity: '1', transform: 'scale(1.15)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
            },
            animation: {
                aurora: 'aurora 14s ease-in-out infinite',
                float: 'float 6s ease-in-out infinite',
                'float-slow': 'float-slow 9s ease-in-out infinite',
                'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
                shimmer: 'shimmer 3s linear infinite',
                marquee: 'marquee 40s linear infinite',
            },
        },
    },

    plugins: [forms, typography],
};
