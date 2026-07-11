import gsap from 'gsap';
import type { App, Directive } from 'vue';

/**
 * v-reveal — fades + lifts an element into place the first time it
 * crosses the viewport. Accepts a number (delay) or { delay, y }.
 */
export const vReveal: Directive<HTMLElement, number | { delay?: number; y?: number } | undefined> = {
    mounted(el, binding) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const value = binding.value;
        const delay = typeof value === 'number' ? value : (value?.delay ?? 0);
        const y = typeof value === 'number' ? 28 : (value?.y ?? 28);

        gsap.set(el, { opacity: 0, y });

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        gsap.to(el, { opacity: 1, y: 0, duration: 1, delay, ease: 'power3.out' });
                        io.unobserve(el);
                    }
                });
            },
            { threshold: 0.15 },
        );

        io.observe(el);
    },
};

/**
 * v-magnetic — nudges an element toward the cursor within its own
 * bounds, then springs back on mouseleave. Used for premium CTA buttons.
 */
export const vMagnetic: Directive<HTMLElement, number | undefined> = {
    mounted(el, binding) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) {
            return;
        }

        const strength = binding.value ?? 0.35;
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });

        function onMove(e: MouseEvent) {
            const rect = el.getBoundingClientRect();
            xTo((e.clientX - rect.left - rect.width / 2) * strength);
            yTo((e.clientY - rect.top - rect.height / 2) * strength);
        }

        function onLeave() {
            xTo(0);
            yTo(0);
        }

        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        (el as any)._magneticCleanup = () => {
            el.removeEventListener('mousemove', onMove);
            el.removeEventListener('mouseleave', onLeave);
        };
    },
    unmounted(el) {
        (el as any)._magneticCleanup?.();
    },
};

/**
 * v-tilt — subtle 3D card tilt that tracks the cursor. Used on
 * glass cards throughout the landing page.
 */
export const vTilt: Directive<HTMLElement, number | undefined> = {
    mounted(el, binding) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) {
            return;
        }

        const max = binding.value ?? 8;
        el.style.transformStyle = 'preserve-3d';

        function onMove(e: MouseEvent) {
            const rect = el.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;
            gsap.to(el, {
                rotateY: px * max,
                rotateX: -py * max,
                transformPerspective: 700,
                duration: 0.4,
                ease: 'power2.out',
            });
        }

        function onLeave() {
            gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' });
        }

        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        (el as any)._tiltCleanup = () => {
            el.removeEventListener('mousemove', onMove);
            el.removeEventListener('mouseleave', onLeave);
        };
    },
    unmounted(el) {
        (el as any)._tiltCleanup?.();
    },
};

export function registerLandingDirectives(app: App) {
    app.directive('reveal', vReveal);
    app.directive('magnetic', vMagnetic);
    app.directive('tilt', vTilt);
}
