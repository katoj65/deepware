<script setup>
import { computed } from 'vue';
import { Link, usePage } from '@inertiajs/vue3';
import AppLayout from '@/Layouts/AppLayout.vue';

const page = usePage();
const firstName = computed(() => page.props.auth.user.name.split(' ')[0]);

const stats = [
    {
        label: 'Active Agents',
        value: '1',
        icon: '<path d="M12 3l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V6l7-3z"/><circle cx="12" cy="11" r="2.2"/>',
    },
    {
        label: 'Workflows Automated',
        value: '6',
        icon: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7.5 7.5L11 16.5"/><path d="M16.5 7.5L13 16.5"/><path d="M8 6h8"/>',
    },
    {
        label: 'Approvals Pending',
        value: '3',
        icon: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0l-3-6z"/><path d="M19 7l-3 6a3 3 0 0 0 6 0l-3-6z"/>',
    },
    {
        label: 'Platform Uptime',
        value: '99.9%',
        icon: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    },
];

const statusStyles = {
    Beta: 'bg-amber-400',
    'Coming Soon': 'bg-white/30',
};

const agents = [
    { name: 'Coffee Trading Agent', industry: 'Agriculture', status: 'Beta' },
    { name: 'Finance Agent', industry: 'Finance', status: 'Coming Soon' },
    { name: 'Compliance Agent', industry: 'Cross-industry', status: 'Coming Soon' },
    { name: 'Warehouse Agent', industry: 'Logistics', status: 'Coming Soon' },
    { name: 'Government Agent', industry: 'Public Sector', status: 'Coming Soon' },
];

const activity = [
    { text: 'Coffee Trading Agent completed a price forecast run', time: '2h ago' },
    { text: "Workflow 'Purchase Approvals' was updated", time: 'Yesterday' },
    { text: 'A new demo request was received', time: '2 days ago' },
    { text: 'Profile information updated', time: '4 days ago' },
];
</script>

<template>
    <AppLayout title="Dashboard">
        <template #header>
            <p class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Workspace</p>
            <h2 class="mt-3 font-display text-2xl font-medium tracking-tight text-white sm:text-3xl">
                Welcome back, {{ firstName }}
            </h2>
            <p class="mt-2 text-sm text-white/50">Here's what's happening across your Deepware workspace.</p>
        </template>

        <div class="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <!-- Stats -->
            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div
                    v-for="s in stats"
                    :key="s.label"
                    v-reveal
                    v-tilt="4"
                    class="glass rounded-2xl p-6"
                >
                    <span
                        class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-aurora-cyan [&>svg]:h-5 [&>svg]:w-5"
                        v-html="`<svg viewBox=&quot;0 0 24 24&quot; fill=&quot;none&quot; stroke=&quot;currentColor&quot; stroke-width=&quot;1.6&quot; stroke-linecap=&quot;round&quot; stroke-linejoin=&quot;round&quot;>${s.icon}</svg>`"
                    ></span>
                    <p class="mt-4 font-display text-2xl text-white">{{ s.value }}</p>
                    <p class="mt-1 text-sm text-white/45">{{ s.label }}</p>
                </div>
            </div>

            <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
                <!-- Agents -->
                <div v-reveal="{ delay: 0.06 }" class="glass-strong rounded-3xl p-6 sm:p-8">
                    <div class="flex items-center justify-between">
                        <h3 class="font-display text-lg text-white">Your Agents</h3>
                        <Link href="/#marketplace" class="text-xs text-white/40 transition hover:text-white">View marketplace</Link>
                    </div>

                    <div class="mt-6 flex flex-col divide-y divide-white/10">
                        <div v-for="a in agents" :key="a.name" class="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                            <div>
                                <p class="font-display text-sm text-white/90">{{ a.name }}</p>
                                <p class="mt-0.5 text-xs text-white/40">{{ a.industry }}</p>
                            </div>
                            <span class="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                                <span class="h-1.5 w-1.5 rounded-full" :class="statusStyles[a.status]"></span>
                                {{ a.status }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Quick actions -->
                <div v-reveal="{ delay: 0.12 }" class="glass-strong rounded-3xl p-6 sm:p-8">
                    <h3 class="font-display text-lg text-white">Quick Actions</h3>
                    <div class="mt-6 flex flex-col gap-3">
                        <Link :href="route('schedule-demo')" class="inline-flex items-center justify-center rounded-full bg-aurora-blue px-5 py-2.5 text-sm font-medium text-white transition hover:bg-aurora-indigo">
                            Schedule a Demo
                        </Link>
                        <Link href="/#marketplace" class="glass inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium text-white/85 transition hover:text-white">
                            Browse Marketplace
                        </Link>
                        <Link :href="route('profile.show')" class="glass inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium text-white/85 transition hover:text-white">
                            View Profile
                        </Link>
                        <Link v-if="$page.props.jetstream.hasApiFeatures" :href="route('api-tokens.index')" class="glass inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium text-white/85 transition hover:text-white">
                            API Tokens
                        </Link>
                    </div>
                </div>
            </div>

            <!-- Activity -->
            <div v-reveal="{ delay: 0.18 }" class="glass-strong mt-6 rounded-3xl p-6 sm:p-8">
                <h3 class="font-display text-lg text-white">Recent Activity</h3>
                <div class="mt-6 flex flex-col gap-5">
                    <div v-for="(item, i) in activity" :key="i" class="flex items-start gap-4">
                        <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aurora-cyan"></span>
                        <div class="flex flex-1 flex-col gap-0.5 border-b border-white/5 pb-5 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                            <p class="text-sm text-white/70">{{ item.text }}</p>
                            <p class="text-xs text-white/35">{{ item.time }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AppLayout>
</template>
