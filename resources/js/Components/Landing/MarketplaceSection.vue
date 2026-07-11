<script setup lang="ts">
type Status = 'Live' | 'Beta' | 'Coming Soon';

const statusStyles: Record<Status, string> = {
    Live: 'bg-emerald-400',
    Beta: 'bg-amber-400',
    'Coming Soon': 'bg-white/30',
};

const agents: {
    name: string;
    industry: string;
    status: Status;
    confidence: number;
    capabilities: string[];
    systems: string[];
}[] = [
    { name: 'Coffee Trading Agent', industry: 'Agriculture', status: 'Beta', confidence: 96, capabilities: ['Quality grading', 'Price forecasting'], systems: ['ERP', 'Trade Finance'] },
    { name: 'Finance Agent', industry: 'Finance', status: 'Coming Soon', confidence: 94, capabilities: ['Reconciliation', 'Risk scoring'], systems: ['SAP', 'Banking APIs'] },
    { name: 'Compliance Agent', industry: 'Cross-industry', status: 'Coming Soon', confidence: 92, capabilities: ['Policy checks', 'Audit trails'], systems: ['Document Store', 'Case Mgmt'] },
    { name: 'Warehouse Agent', industry: 'Logistics', status: 'Coming Soon', confidence: 90, capabilities: ['Stock rebalancing', 'Pick routing'], systems: ['WMS', 'IoT Sensors'] },
    { name: 'Government Agent', industry: 'Public Sector', status: 'Coming Soon', confidence: 81, capabilities: ['Case triage', 'Eligibility checks'], systems: ['Case Mgmt', 'Citizen Portals'] },
    { name: 'Healthcare Agent', industry: 'Healthcare', status: 'Coming Soon', confidence: 83, capabilities: ['Clinical summarization', 'Referral routing'], systems: ['EHR', 'Scheduling'] },
    { name: 'Construction Agent', industry: 'Construction', status: 'Coming Soon', confidence: 78, capabilities: ['Progress tracking', 'Safety flags'], systems: ['BIM Tools', 'Procurement'] },
    { name: 'Logistics Agent', industry: 'Logistics', status: 'Coming Soon', confidence: 91, capabilities: ['Route optimization', 'Customs prediction'], systems: ['TMS', 'Customs APIs'] },
    { name: 'Legal Agent', industry: 'Legal', status: 'Coming Soon', confidence: 70, capabilities: ['Contract review', 'Clause extraction'], systems: ['DMS', 'E-signature'] },
    { name: 'Education Agent', industry: 'Education', status: 'Coming Soon', confidence: 72, capabilities: ['Adaptive pathways', 'Grading assist'], systems: ['LMS', 'SIS'] },
];
</script>

<template>
    <section id="marketplace" class="relative py-32 sm:py-40">
        <div class="aurora-blob left-[10%] top-0 h-[500px] w-[500px] animate-aurora bg-aurora-purple/20"></div>
        <div class="aurora-blob right-[5%] bottom-0 h-[500px] w-[500px] animate-aurora bg-aurora-blue/20 [animation-delay:4s]"></div>

        <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
                <p v-reveal class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Coming Next</p>
                <h2 v-reveal="{ delay: 0.08 }" class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                    An App Store for AI Agents
                </h2>
                <p v-reveal="{ delay: 0.16 }" class="mt-6 text-base leading-relaxed text-white/50 sm:text-lg">
                    Every agent in the Deepware marketplace ships with declared capabilities, connected systems,
                    and a live confidence score, so you always know exactly what you're deploying.
                </p>
            </div>

            <div class="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div
                    v-for="(agent, i) in agents"
                    :key="agent.name"
                    v-reveal="{ delay: 0.04 * (i % 4) }"
                    :class="i % 2 === 0 ? 'animate-float' : 'animate-float-slow'"
                    :style="{ animationDelay: `${(i % 5) * 0.4}s` }"
                >
                    <div v-tilt="8" class="glass-strong flex h-full flex-col gap-4 rounded-2xl p-6 shadow-glass">
                        <div class="flex items-start justify-between gap-2">
                            <div>
                                <p class="text-[10px] uppercase tracking-[0.2em] text-white/35">{{ agent.industry }}</p>
                                <h3 class="mt-1 font-display text-base text-white">{{ agent.name }}</h3>
                            </div>
                            <span class="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-white/60">
                                <span class="h-1.5 w-1.5 rounded-full" :class="statusStyles[agent.status]"></span>
                                {{ agent.status }}
                            </span>
                        </div>

                        <div class="flex flex-wrap gap-1.5">
                            <span
                                v-for="cap in agent.capabilities"
                                :key="cap"
                                class="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/55"
                            >
                                {{ cap }}
                            </span>
                        </div>

                        <div>
                            <p class="text-[10px] uppercase tracking-[0.2em] text-white/30">Connected systems</p>
                            <p class="mt-1 text-xs text-white/50">{{ agent.systems.join(' · ') }}</p>
                        </div>

                        <div class="mt-auto pt-2">
                            <div class="flex items-center justify-between text-[11px] text-white/40">
                                <span>Confidence score</span>
                                <span class="text-white/70">{{ agent.confidence }}%</span>
                            </div>
                            <div class="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                                <div
                                    class="h-full rounded-full bg-gradient-to-r from-aurora-blue via-aurora-cyan to-aurora-purple"
                                    :style="{ width: `${agent.confidence}%` }"
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
