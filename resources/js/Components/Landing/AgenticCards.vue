<script setup lang="ts">
const capabilities = [
    {
        title: 'Reasoning',
        desc: 'Agents break down ambiguous business problems into structured, verifiable steps before acting.',
    },
    {
        title: 'Planning',
        desc: 'Multi-step plans are generated, sequenced, and revised as new information arrives mid-workflow.',
    },
    {
        title: 'Memory',
        desc: 'Long- and short-term context persists across sessions via a shared enterprise knowledge graph.',
    },
    {
        title: 'Tool Use',
        desc: 'Agents call internal APIs, databases, and business systems as native extensions of themselves.',
    },
    {
        title: 'Multi-Agent Collaboration',
        desc: 'Specialized agents negotiate, delegate, and hand off work the way departments do inside a company.',
    },
    {
        title: 'Workflow Automation',
        desc: 'Approvals, escalations, and routing are executed automatically against your operating procedures.',
    },
    {
        title: 'Enterprise Integrations',
        desc: 'Native connections into ERPs, CRMs, banks, and logistics platforms, with no brittle middleware.',
    },
    {
        title: 'Human Oversight',
        desc: 'Every consequential action carries a confidence score and an approval gate a human can control.',
    },
];
</script>

<template>
    <section class="relative py-32 sm:py-40">
        <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
                <p v-reveal class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Foundations</p>
                <h2 v-reveal="{ delay: 0.08 }" class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                    What is Agentic AI?
                </h2>
                <p v-reveal="{ delay: 0.16 }" class="mt-6 text-base leading-relaxed text-white/50 sm:text-lg">
                    Eight capabilities separate a true agentic system from a chat interface bolted onto a model.
                </p>
            </div>

            <div class="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div
                    v-for="(cap, i) in capabilities"
                    :key="cap.title"
                    v-reveal="{ delay: 0.05 * (i % 4) }"
                    v-tilt="10"
                    class="glass group relative overflow-hidden rounded-2xl p-6 transition-colors duration-300 hover:border-white/20"
                >
                    <div
                        class="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-aurora-blue/0 to-aurora-purple/0 blur-2xl transition-all duration-500 group-hover:from-aurora-blue/30 group-hover:to-aurora-purple/30"
                    ></div>
                    <span class="font-display text-2xl text-white/25 transition-colors duration-300 group-hover:text-aurora-cyan">
                        {{ String(i + 1).padStart(2, '0') }}
                    </span>
                    <h3 class="mt-4 font-display text-lg text-white">{{ cap.title }}</h3>
                    <p class="mt-2 text-sm leading-relaxed text-white/45">{{ cap.desc }}</p>
                </div>
            </div>
        </div>
    </section>
</template>
