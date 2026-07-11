<script setup lang="ts">
import { ref } from 'vue';

const email = ref('');
const subscribed = ref(false);

function subscribe() {
    if (!email.value) return;
    subscribed.value = true;
    email.value = '';
}
</script>

<template>
    <footer class="relative w-full bg-space-950 py-16">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
                <div>
                    <div class="flex items-center gap-2.5">
                        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-aurora-blue via-aurora-cyan to-aurora-purple">
                            <span class="h-2 w-2 rounded-full bg-white"></span>
                        </span>
                        <span class="font-display text-[15px] font-semibold text-white">Deepware</span>
                    </div>
                    <p class="mt-4 max-w-xs text-sm leading-relaxed text-white/40">
                        Agentic AI infrastructure for the next generation of intelligent businesses.
                    </p>
                    <p class="mt-6 text-xs uppercase tracking-[0.2em] text-white/30">Dubai, United Arab Emirates</p>
                </div>

                <div>
                    <p class="text-xs uppercase tracking-[0.2em] text-white/30">Company</p>
                    <ul class="mt-4 space-y-2.5 text-sm text-white/50">
                        <li><a href="#vision" class="transition hover:text-white">Platform</a></li>
                        <li><a href="#industries" class="transition hover:text-white">Industries</a></li>
                        <li><a href="#bean-origin" class="transition hover:text-white">Bean Origin</a></li>
                        <li><a href="mailto:hello@deepwaretechnologies.com" class="transition hover:text-white">hello@deepwaretechnologies.com</a></li>
                    </ul>
                </div>

                <div>
                    <p class="text-xs uppercase tracking-[0.2em] text-white/30">Stay in the loop</p>
                    <form class="mt-4 flex gap-2" @submit.prevent="subscribe">
                        <input
                            v-model="email"
                            type="email"
                            required
                            placeholder="you@company.com"
                            class="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50"
                        />
                        <button
                            type="submit"
                            class="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-medium text-space-950 transition hover:bg-white/90"
                        >
                            Join
                        </button>
                    </form>
                    <p v-if="subscribed" class="mt-2 text-xs text-aurora-cyan">You're on the list.</p>

                    <div class="mt-6 flex items-center gap-3">
                        <a
                            href="https://www.linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            class="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:text-white"
                        >
                            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>
                        </a>
                        <a
                            href="https://x.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="X (Twitter)"
                            class="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:text-white"
                        >
                            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.6 8.7L23.3 22h-7.1l-5.6-6.9L4.2 22H1l8.1-9.3L.9 2H8.2l5.1 6.3L18.9 2zm-1.2 18h1.9L7.4 4H5.4l12.3 16z"/></svg>
                        </a>
                    </div>
                </div>
            </div>

            <div class="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
                <p>&copy; {{ new Date().getFullYear() }} Deepware Technologies. All rights reserved.</p>
                <p>Building the operating system for Agentic AI.</p>
            </div>
        </div>
    </footer>
</template>
