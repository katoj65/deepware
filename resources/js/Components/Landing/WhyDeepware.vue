<script setup lang="ts">
const features = [
    {
        title: 'Sovereign AI',
        desc: 'Data residency, local compute, and full control, built for the UAE\'s national AI agenda.',
        icon: '<path d="M12 3l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V6l7-3z"/><circle cx="12" cy="11" r="2.2"/>',
    },
    {
        title: 'Enterprise Security',
        desc: 'SOC 2-aligned controls, encryption everywhere, and granular role-based access.',
        icon: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    },
    {
        title: 'Knowledge Graph',
        desc: 'A living map of your business that every agent reasons over in real time.',
        icon: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7.5 7.5L11 16.5"/><path d="M16.5 7.5L13 16.5"/><path d="M8 6h8"/>',
    },
    {
        title: 'Human-in-the-Loop Governance',
        desc: 'Policy-driven guardrails and approval checkpoints on every consequential action.',
        icon: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0l-3-6z"/><path d="M19 7l-3 6a3 3 0 0 0 6 0l-3-6z"/>',
    },
    {
        title: 'Open Integrations',
        desc: 'Elastic infrastructure with open APIs that plug into your existing stack.',
        icon: '<path d="M9 15l-3 3a2.5 2.5 0 1 1-3.5-3.5l3-3"/><path d="M15 9l3-3a2.5 2.5 0 1 1 3.5 3.5l-3 3"/><path d="M8 16l8-8"/>',
    },
    {
        title: 'Full Observability',
        desc: 'End-to-end tracing and analytics across every agent decision and outcome.',
        icon: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    },
];
</script>

<template>
    <section class="relative py-32 sm:py-40">
        <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
                <p v-reveal class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Why Deepware</p>
                <h2 v-reveal="{ delay: 0.08 }" class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                    Enterprise-Grade, From the Ground Up
                </h2>
            </div>

            <div class="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div
                    v-for="(f, i) in features"
                    :key="f.title"
                    v-reveal="{ delay: 0.04 * (i % 3) }"
                    v-tilt="5"
                    class="glass group relative overflow-hidden rounded-2xl p-6"
                >
                    <div
                        class="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-aurora-blue/0 blur-3xl transition-all duration-500 group-hover:bg-aurora-blue/20"
                    ></div>
                    <span
                        class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-aurora-cyan [&>svg]:h-5 [&>svg]:w-5"
                        v-html="`<svg viewBox=&quot;0 0 24 24&quot; fill=&quot;none&quot; stroke=&quot;currentColor&quot; stroke-width=&quot;1.6&quot; stroke-linecap=&quot;round&quot; stroke-linejoin=&quot;round&quot;>${f.icon}</svg>`"
                    ></span>
                    <h3 class="mt-4 font-display text-lg text-white">{{ f.title }}</h3>
                    <p class="mt-2 text-sm leading-relaxed text-white/45">{{ f.desc }}</p>
                </div>
            </div>
        </div>
    </section>
</template>
