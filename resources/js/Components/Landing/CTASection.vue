<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
</script>

<template>
    <section id="cta" class="relative py-32 sm:py-44">
        <div class="aurora-blob left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 animate-aurora bg-gradient-to-br from-aurora-blue/30 to-aurora-purple/30"></div>

        <div class="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 v-reveal class="font-display text-4xl font-medium tracking-tight text-white sm:text-6xl">
                Build Your <span class="text-gradient">AI Workforce</span>
            </h2>
            <p v-reveal="{ delay: 0.1 }" class="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg">
                Transform your business with intelligent AI agents designed for your industry.
            </p>

            <div v-reveal="{ delay: 0.2 }" class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                    v-magnetic
                    :href="route('schedule-demo')"
                    class="inline-flex items-center justify-center rounded-full bg-aurora-blue px-8 py-3.5 text-sm font-medium text-white transition hover:bg-aurora-indigo"
                >
                    Schedule a Demo
                </Link>
                <a
                    v-magnetic
                    href="mailto:hello@deepwaretechnologies.com?subject=Talk%20to%20the%20Deepware%20Team"
                    class="glass inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium text-white/85 transition hover:text-white"
                >
                    Talk to Our Team
                </a>
            </div>
        </div>
    </section>
</template>
