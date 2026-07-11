<script setup lang="ts">
const credentials = ['Founder & CEO', 'Sovereign AI · UAE', 'Agentic Infrastructure'];
</script>

<template>
    <section id="founder" class="relative py-32 sm:py-40">
        <div class="aurora-blob left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 animate-aurora bg-aurora-purple/15"></div>

        <div class="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
                <p v-reveal class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Leadership</p>
                <h2 v-reveal="{ delay: 0.08 }" class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                    Meet the Founder
                </h2>
            </div>

            <div class="glass-strong relative mt-16 grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl p-6 shadow-glass sm:p-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
                <div
                    class="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aurora-blue/20 blur-3xl"
                ></div>
                <div
                    class="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-aurora-purple/20 blur-3xl"
                ></div>

                <div v-reveal class="relative mx-auto lg:mx-0">
                    <div v-tilt="8" class="relative aspect-square w-52 sm:w-60">
                        <div class="absolute -inset-[3px] rounded-[1.75rem] bg-gradient-to-br from-aurora-blue via-aurora-cyan to-aurora-purple opacity-80"></div>
                        <div class="glass-strong absolute inset-[3px] overflow-hidden rounded-[1.6rem]">
                            <img src="/image/image.png" alt="Joshua Kato" class="h-full w-full object-cover object-top" />
                        </div>
                        <div class="glass absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-medium text-white/85 shadow-glass">
                            <span class="h-1.5 w-1.5 rounded-full bg-aurora-cyan shadow-glow-cyan"></span>
                            Founder & CEO
                        </div>
                    </div>
                </div>

                <div class="relative">
                    <svg class="h-8 w-8 text-aurora-cyan/40" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7.2 6C4.3 7.7 3 10 3 12.8c0 2.5 1.6 4.2 3.7 4.2 1.9 0 3.3-1.4 3.3-3.2 0-1.7-1.2-3-2.8-3-.3 0-.6 0-.8.1.2-1.6 1.7-3.4 3.6-4.4L7.2 6Zm9 0c-2.9 1.7-4.2 4-4.2 6.8 0 2.5 1.6 4.2 3.7 4.2 1.9 0 3.3-1.4 3.3-3.2 0-1.7-1.2-3-2.8-3-.3 0-.6 0-.8.1.2-1.6 1.7-3.4 3.6-4.4L16.2 6Z" />
                    </svg>

                    <p v-reveal="{ delay: 0.1 }" class="mt-4 font-display text-2xl font-medium tracking-tight text-white sm:text-3xl">
                        <span class="text-gradient">Joshua Kato</span>
                    </p>

                    <p v-reveal="{ delay: 0.16 }" class="mt-5 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
                        Joshua Kato founded Deepware Technologies to bring sovereign, enterprise-grade agentic AI
                        infrastructure to the UAE and beyond. His goal is to give businesses a way to deploy AI
                        agents that reason, collaborate, and act across their systems without ever losing control
                        of their data.
                    </p>

                    <div v-reveal="{ delay: 0.24 }" class="mt-7 flex flex-wrap gap-2.5">
                        <span
                            v-for="c in credentials"
                            :key="c"
                            class="glass rounded-full px-4 py-1.5 text-xs font-medium text-white/70"
                        >
                            {{ c }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
