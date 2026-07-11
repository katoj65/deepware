<script setup lang="ts">
import { Head, useForm, usePage } from '@inertiajs/vue3';
import Navbar from '@/Components/Landing/Navbar.vue';
import Footer from '@/Components/Landing/Footer.vue';

const page = usePage<{ flash: { success?: boolean } }>();

const industries = [
    'Agriculture',
    'Finance',
    'Government',
    'Healthcare',
    'Construction',
    'Logistics',
    'Manufacturing',
    'Education',
    'Retail',
    'Other',
];

const benefits = [
    'A guided walkthrough of the agent runtime, tailored to your industry',
    'A look at how the knowledge graph maps your existing systems',
    'A clear view of sovereignty, security, and governance controls',
    'Answers on rollout timelines, pricing, and integration paths',
];

const form = useForm({
    name: '',
    email: '',
    company: '',
    phone: '',
    industry: '',
    message: '',
});

function submit() {
    form.post(route('schedule-demo.store'), {
        preserveScroll: true,
        onSuccess: () => form.reset(),
    });
}
</script>

<template>
    <Head title="Schedule a Demo: Deepware Technologies">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link href="https://fonts.bunny.net/css?family=space-grotesk:500,600,700|inter:400,500,600&display=swap" rel="stylesheet" />
    </Head>

    <div class="landing relative min-h-screen overflow-x-clip">
        <Navbar :can-login="true" :can-register="true" />

        <main class="relative py-24 sm:py-32">
            <div class="aurora-blob left-[-10%] top-[-10%] h-[520px] w-[520px] animate-aurora bg-aurora-blue/30"></div>
            <div class="aurora-blob right-[-15%] top-[20%] h-[480px] w-[480px] animate-aurora bg-aurora-purple/25 [animation-delay:3s]"></div>

            <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
                    <div v-reveal>
                        <p class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Schedule a Demo</p>
                        <h1 class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                            See Your <span class="text-gradient">Agentic AI Workforce</span> in Action
                        </h1>
                        <p class="mt-6 max-w-md text-base leading-relaxed text-white/50 sm:text-lg">
                            Tell us a little about your business and we'll set up a walkthrough with our team,
                            tailored to how you'd put Deepware to work.
                        </p>

                        <ul class="mt-10 flex flex-col gap-4">
                            <li v-for="b in benefits" :key="b" class="flex items-start gap-3">
                                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aurora-cyan/15 text-aurora-cyan">
                                    <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span class="text-sm leading-relaxed text-white/60">{{ b }}</span>
                            </li>
                        </ul>
                    </div>

                    <div v-reveal="{ delay: 0.1 }" class="glass-strong relative overflow-hidden rounded-3xl p-6 shadow-glass sm:p-8">
                        <div v-if="page.props.flash.success" class="rounded-2xl border border-aurora-cyan/30 bg-aurora-cyan/10 p-6 text-center">
                            <p class="font-display text-lg text-white">Thanks, we've got it.</p>
                            <p class="mt-2 text-sm leading-relaxed text-white/60">
                                Someone from our team will reach out shortly to schedule your demo.
                            </p>
                        </div>

                        <form v-else class="flex flex-col gap-5" @submit.prevent="submit">
                            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label for="name" class="text-xs uppercase tracking-[0.15em] text-white/40">Full Name</label>
                                    <input
                                        id="name"
                                        v-model="form.name"
                                        type="text"
                                        class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                                        placeholder="Jane Doe"
                                    />
                                    <p v-if="form.errors.name" class="mt-1.5 text-xs text-rose-400">{{ form.errors.name }}</p>
                                </div>
                                <div>
                                    <label for="email" class="text-xs uppercase tracking-[0.15em] text-white/40">Work Email</label>
                                    <input
                                        id="email"
                                        v-model="form.email"
                                        type="email"
                                        class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                                        placeholder="jane@company.com"
                                    />
                                    <p v-if="form.errors.email" class="mt-1.5 text-xs text-rose-400">{{ form.errors.email }}</p>
                                </div>
                            </div>

                            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label for="company" class="text-xs uppercase tracking-[0.15em] text-white/40">Company</label>
                                    <input
                                        id="company"
                                        v-model="form.company"
                                        type="text"
                                        class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                                        placeholder="Company name"
                                    />
                                    <p v-if="form.errors.company" class="mt-1.5 text-xs text-rose-400">{{ form.errors.company }}</p>
                                </div>
                                <div>
                                    <label for="phone" class="text-xs uppercase tracking-[0.15em] text-white/40">Phone (optional)</label>
                                    <input
                                        id="phone"
                                        v-model="form.phone"
                                        type="tel"
                                        class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                                        placeholder="+971 ..."
                                    />
                                    <p v-if="form.errors.phone" class="mt-1.5 text-xs text-rose-400">{{ form.errors.phone }}</p>
                                </div>
                            </div>

                            <div>
                                <label for="industry" class="text-xs uppercase tracking-[0.15em] text-white/40">Industry</label>
                                <select
                                    id="industry"
                                    v-model="form.industry"
                                    class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                                >
                                    <option value="" class="bg-space-900">Select an industry</option>
                                    <option v-for="i in industries" :key="i" :value="i" class="bg-space-900">{{ i }}</option>
                                </select>
                                <p v-if="form.errors.industry" class="mt-1.5 text-xs text-rose-400">{{ form.errors.industry }}</p>
                            </div>

                            <div>
                                <label for="message" class="text-xs uppercase tracking-[0.15em] text-white/40">What are you hoping to solve? (optional)</label>
                                <textarea
                                    id="message"
                                    v-model="form.message"
                                    rows="3"
                                    class="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                                    placeholder="Tell us a bit about your workflow or challenge"
                                ></textarea>
                                <p v-if="form.errors.message" class="mt-1.5 text-xs text-rose-400">{{ form.errors.message }}</p>
                            </div>

                            <button
                                v-magnetic
                                type="submit"
                                :disabled="form.processing"
                                class="mt-2 inline-flex items-center justify-center rounded-full bg-aurora-blue px-7 py-3.5 text-sm font-medium text-white transition hover:bg-aurora-indigo disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {{ form.processing ? 'Sending...' : 'Request a Demo' }}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </main>

        <Footer />
    </div>
</template>
