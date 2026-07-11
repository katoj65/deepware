<script setup lang="ts">
import { computed } from 'vue';

const agents = [
    { label: 'Finance Agent', icon: '◈' },
    { label: 'Compliance Agent', icon: '◆' },
    { label: 'Operations Agent', icon: '◇' },
    { label: 'Sales Agent', icon: '◎' },
    { label: 'Warehouse Agent', icon: '▣' },
    { label: 'Support Agent', icon: '◐' },
    { label: 'Planning Agent', icon: '◒' },
];

const positioned = computed(() =>
    agents.map((agent, i) => {
        const angle = (360 / agents.length) * i - 90;
        const rad = (angle * Math.PI) / 180;
        const rx = 44;
        const ry = 42;
        return {
            ...agent,
            style: {
                left: `${50 + rx * Math.cos(rad)}%`,
                top: `${50 + ry * Math.sin(rad)}%`,
                animationDelay: `${i * 0.4}s`,
            },
        };
    }),
);
</script>

<template>
    <section id="vision" class="relative py-32 sm:py-40">
        <div class="landing-grid absolute inset-0 opacity-60"></div>

        <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
                <p v-reveal class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Not another chatbot</p>
                <h2 v-reveal="{ delay: 0.08 }" class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                    The Infrastructure Behind Intelligent Businesses
                </h2>
                <p v-reveal="{ delay: 0.16 }" class="mt-6 text-base leading-relaxed text-white/50 sm:text-lg">
                    Deepware is the runtime where digital workforces live: a fabric of specialized agents that
                    reason, decide, and act together, coordinated through intelligent workflows and always
                    accountable to human oversight.
                </p>
            </div>

            <div v-reveal="{ delay: 0.24 }" class="relative mx-auto mt-20 aspect-square w-full max-w-2xl">
                <!-- connective rings -->
                <div class="absolute inset-[8%] rounded-full border border-white/[0.06]"></div>
                <div class="absolute inset-[24%] rounded-full border border-white/[0.08]"></div>

                <!-- central hub -->
                <div class="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                    <div class="glass-strong flex h-28 w-28 flex-col items-center justify-center rounded-full text-center shadow-glow sm:h-32 sm:w-32">
                        <span class="font-display text-sm font-semibold text-white">Deepware</span>
                        <span class="text-[10px] uppercase tracking-[0.2em] text-aurora-cyan/80">Orchestrator</span>
                    </div>
                    <div class="absolute inset-0 -z-10 animate-pulse-glow rounded-full bg-aurora-blue/30 blur-2xl"></div>
                </div>

                <!-- agent nodes -->
                <div
                    v-for="agent in positioned"
                    :key="agent.label"
                    class="absolute -translate-x-1/2 -translate-y-1/2 animate-float"
                    :style="agent.style"
                >
                    <div v-tilt="6" class="glass flex w-32 flex-col items-center gap-1.5 rounded-2xl px-3 py-4 text-center sm:w-36">
                        <span class="text-lg text-aurora-cyan">{{ agent.icon }}</span>
                        <span class="font-display text-xs text-white/85">{{ agent.label }}</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
