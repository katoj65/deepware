<script setup lang="ts">
import { Link } from '@inertiajs/vue3';

const flow = [
    { label: 'Business Systems', hint: 'ERP · CRM · Databases' },
    { label: 'Agent Runtime', hint: 'Execution & orchestration' },
    { label: 'AI Agents', hint: 'Reasoning & planning' },
    { label: 'Knowledge Graph', hint: 'Context & memory' },
    { label: 'Workflow Engine', hint: 'Approvals & routing' },
    { label: 'Enterprise Automation', hint: 'Outcomes at scale' },
];
</script>

<template>
    <section id="top" class="relative flex min-h-screen items-center overflow-hidden">
        <!-- Ambient background layers -->
        <div class="landing-grid absolute inset-0"></div>
        <div class="aurora-blob left-[-10%] top-[-10%] h-[520px] w-[520px] animate-aurora bg-aurora-blue/40"></div>
        <div class="aurora-blob right-[-15%] top-[10%] h-[560px] w-[560px] animate-aurora bg-aurora-purple/30 [animation-delay:3s]"></div>
        <div class="aurora-blob bottom-[-20%] left-[20%] h-[480px] w-[480px] animate-aurora bg-aurora-cyan/25 [animation-delay:6s]"></div>
        <div class="noise-overlay"></div>

        <div class="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
            <!-- Copy -->
            <div>
                <div v-reveal class="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs tracking-wide text-white/60">
                    <span class="h-1.5 w-1.5 rounded-full bg-aurora-cyan shadow-glow-cyan"></span>
                    Sovereign Agentic AI Infrastructure, Built in the UAE
                </div>

                <h1 v-reveal="{ delay: 0.1 }" class="font-display text-[2.6rem] font-medium leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4rem]">
                    Building the Future of
                    <span class="text-gradient">Sovereign Agentic AI</span>
                </h1>

                <p v-reveal="{ delay: 0.22 }" class="mt-7 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
                    We're Deepware Technologies. We build sovereign, enterprise-grade AI infrastructure that supports
                    the UAE's national AI agenda, so businesses can deploy AI agents that reason, work together, and
                    carry out complex workflows across every industry. Your data and compute stay right where they
                    belong, inside UAE borders.
                </p>

                <div v-reveal="{ delay: 0.34 }" class="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <a
                        v-magnetic
                        href="#architecture"
                        class="inline-flex items-center justify-center rounded-full bg-aurora-blue px-7 py-3.5 text-sm font-medium text-white transition hover:bg-aurora-indigo"
                    >
                        Explore the Platform
                    </a>
                    <Link
                        v-magnetic
                        :href="route('schedule-demo')"
                        class="glass inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white/85 transition hover:text-white"
                    >
                        Book a Demo
                        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>

                <div v-reveal="{ delay: 0.46 }" class="mt-16 flex flex-wrap items-center gap-x-10 gap-y-4 text-white/35">
                    <span class="text-xs uppercase tracking-[0.2em]">Trusted foundations</span>
                    <span class="font-display text-sm text-white/50">UAE Data Sovereignty</span>
                    <span class="font-display text-sm text-white/50">SOC 2-aligned</span>
                    <span class="font-display text-sm text-white/50">Human-in-the-loop</span>
                    <span class="font-display text-sm text-white/50">Enterprise SSO</span>
                </div>
            </div>

            <!-- Flow visualization -->
            <div v-reveal="{ delay: 0.2 }" class="relative mx-auto w-full max-w-sm">
                <div class="glass-strong relative rounded-3xl p-6 shadow-glass">
                    <p class="mb-5 text-center text-[11px] uppercase tracking-[0.25em] text-white/40">Live orchestration</p>
                    <div class="flex flex-col items-stretch">
                        <template v-for="(node, i) in flow" :key="node.label">
                            <div class="glass flex items-center justify-between rounded-xl px-4 py-3">
                                <div>
                                    <p class="font-display text-sm text-white/90">{{ node.label }}</p>
                                    <p class="text-[11px] text-white/40">{{ node.hint }}</p>
                                </div>
                                <span
                                    class="h-2 w-2 shrink-0 rounded-full bg-aurora-cyan animate-pulse-glow"
                                    :style="{ animationDelay: `${i * 0.3}s` }"
                                ></span>
                            </div>
                            <div v-if="i < flow.length - 1" class="relative mx-auto h-8 w-px overflow-hidden bg-white/10">
                                <span
                                    class="absolute left-1/2 top-0 h-3 w-1.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-aurora-cyan to-aurora-blue"
                                    :style="{ animation: `flowDot 2.4s ${i * 0.35}s linear infinite` }"
                                ></span>
                            </div>
                        </template>
                    </div>
                </div>

                <div class="absolute -right-6 -top-6 -z-10 h-32 w-32 rounded-full bg-aurora-purple/30 blur-3xl"></div>
                <div class="absolute -bottom-8 -left-8 -z-10 h-32 w-32 rounded-full bg-aurora-blue/30 blur-3xl"></div>
            </div>
        </div>

        <div v-reveal="{ delay: 0.6 }" class="absolute inset-x-0 bottom-8 hidden justify-center sm:flex">
            <div class="flex flex-col items-center gap-2 text-white/30">
                <span class="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
                <span class="h-9 w-5 rounded-full border border-white/20 p-1">
                    <span class="block h-1.5 w-1.5 animate-bounce rounded-full bg-white/50"></span>
                </span>
            </div>
        </div>
    </section>
</template>

<style scoped>
@keyframes flowDot {
    0% {
        top: -10%;
        opacity: 0;
    }
    15% {
        opacity: 1;
    }
    85% {
        opacity: 1;
    }
    100% {
        top: 100%;
        opacity: 0;
    }
}
</style>
