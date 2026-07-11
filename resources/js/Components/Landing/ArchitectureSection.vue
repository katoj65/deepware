<script setup lang="ts">
const tiers: { nodes: string[]; emphasis?: boolean }[] = [
    { nodes: ['Enterprise Apps', 'Business APIs'] },
    { nodes: ['Deepware Platform'], emphasis: true },
    { nodes: ['Knowledge Graph', 'Agent Runtime', 'Workflow Engine', 'AI Memory'] },
    { nodes: ['AI Agents'] },
    { nodes: ['Business Outcomes'], emphasis: true },
];
</script>

<template>
    <section id="architecture" class="relative py-32 sm:py-40">
        <div class="aurora-blob left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 animate-aurora bg-aurora-indigo/20"></div>

        <div class="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
                <p v-reveal class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Platform Architecture</p>
                <h2 v-reveal="{ delay: 0.08 }" class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                    One Runtime. Every System. Every Agent.
                </h2>
                <p v-reveal="{ delay: 0.16 }" class="mt-6 text-base leading-relaxed text-white/50 sm:text-lg">
                    Enterprise data flows in, agents reason over a living knowledge graph, and the workflow engine
                    turns decisions into governed business outcomes.
                </p>
            </div>

            <div class="mt-20 flex flex-col items-center">
                <template v-for="(tier, ti) in tiers" :key="ti">
                    <div v-reveal="{ delay: 0.05 * ti }" class="flex w-full flex-wrap items-stretch justify-center gap-4">
                        <div
                            v-for="node in tier.nodes"
                            :key="node"
                            v-tilt="6"
                            class="relative flex min-w-[160px] flex-1 items-center justify-center rounded-2xl px-6 py-5 text-center sm:flex-none"
                            :class="tier.emphasis ? 'glass-strong shadow-glow' : 'glass'"
                        >
                            <span
                                class="font-display text-sm"
                                :class="tier.emphasis ? 'text-white' : 'text-white/80'"
                            >
                                {{ node }}
                            </span>
                            <span
                                v-if="tier.emphasis"
                                class="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-r from-aurora-blue/40 via-aurora-cyan/30 to-aurora-purple/40 opacity-60 blur-md"
                            ></span>
                        </div>
                    </div>

                    <div v-if="ti < tiers.length - 1" class="relative my-2 h-10 w-px overflow-hidden bg-white/10">
                        <span
                            class="absolute left-1/2 top-0 h-4 w-1.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-aurora-cyan to-transparent"
                            :style="{ animation: `archPulse 2.2s ${ti * 0.3}s linear infinite` }"
                        ></span>
                    </div>
                </template>
            </div>
        </div>
    </section>
</template>

<style scoped>
@keyframes archPulse {
    0% {
        top: -20%;
        opacity: 0;
    }
    20% {
        opacity: 1;
    }
    80% {
        opacity: 1;
    }
    100% {
        top: 100%;
        opacity: 0;
    }
}
</style>
