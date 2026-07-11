<script setup lang="ts">
const chain = ['Coffee Farmers', 'Cooperatives', 'Exporters', 'Warehouses', 'Banks', 'Shipping', 'International Buyers'];
</script>

<template>
    <section id="bean-origin" class="relative py-32 sm:py-40">
        <div class="aurora-blob left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 animate-aurora bg-aurora-blue/10"></div>

        <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
                <p v-reveal class="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">
                    <span class="h-1.5 w-1.5 rounded-full bg-aurora-cyan"></span>
                    First Vertical Solution
                </p>
                <h2 v-reveal="{ delay: 0.08 }" class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                    Bean Origin
                </h2>
                <p v-reveal="{ delay: 0.16 }" class="mt-6 text-base leading-relaxed text-white/50 sm:text-lg">
                    An agentic AI platform for agricultural commodity trading that coordinates every actor from
                    smallholder farm to international buyer with real-time visibility and trust.
                </p>
            </div>

            <div v-reveal="{ delay: 0.24 }" class="glass-strong mt-16 rounded-3xl p-6 sm:p-10">
                <div class="flex flex-col items-stretch gap-0 lg:flex-row lg:items-center lg:gap-0">
                    <template v-for="(stage, i) in chain" :key="stage">
                        <div class="glass flex flex-1 flex-col items-center gap-2 rounded-2xl px-4 py-5 text-center">
                            <span class="font-display text-sm text-white/90">{{ stage }}</span>
                        </div>
                        <div
                            v-if="i < chain.length - 1"
                            class="relative mx-auto h-8 w-px overflow-hidden bg-white/10 lg:h-px lg:w-8"
                        >
                            <div
                                class="absolute inset-0 bg-[length:250%_250%] bg-gradient-to-br from-transparent via-aurora-cyan to-transparent"
                                :style="{ animation: `beanFlow 2.6s ${i * 0.25}s linear infinite` }"
                            ></div>
                        </div>
                    </template>
                </div>

                <div class="mt-10 flex items-center justify-center gap-2 text-center">
                    <span class="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-aurora-purple"></span>
                    <p class="text-xs text-white/40">AI agents coordinate quality scoring, financing, and logistics at every stage</p>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
@keyframes beanFlow {
    0% {
        background-position: -50% -50%;
    }
    100% {
        background-position: 150% 150%;
    }
}
</style>
