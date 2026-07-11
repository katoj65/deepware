<script setup lang="ts">
import { ref } from 'vue';

const icons: Record<string, string> = {
    Agriculture: '<path d="M6 20c-1.5-6 2-13 12-15-1 8-4 13-12 15z"/><path d="M8 18c2-3 5-6 9-8"/>',
    Finance: '<path d="M4 20V14"/><path d="M10 20V9"/><path d="M16 20V5"/><path d="M3 20h18"/>',
    Government: '<path d="M4 9l8-5 8 5"/><path d="M3 20h18"/><path d="M6 9v9"/><path d="M10 9v9"/><path d="M14 9v9"/><path d="M18 9v9"/>',
    Healthcare: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8"/><path d="M8 12h8"/>',
    Construction: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M2 15h20"/><path d="M12 7v3"/>',
    Logistics: '<rect x="2" y="9" width="12" height="7"/><path d="M14 12h4l3 3v1h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
    Manufacturing: '<path d="M3 20V11l5 3v-3l5 3v-3l5 3v6z"/><path d="M3 20h17"/><path d="M8 8V6"/><path d="M13 8V6"/>',
    Education: '<path d="M2 9l10-4 10 4-10 4-10-4z"/><path d="M6 11v4c0 1.5 3 3 6 3s6-1.5 6-3v-4"/><path d="M22 9v6"/>',
    Retail: '<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
};

const industries = [
    {
        name: 'Agriculture',
        challenge: 'Fragmented smallholder data and opaque commodity pricing',
        capability: 'Yield forecasting, quality grading, price intelligence',
        workflow: 'Farmer onboarding → quality scoring → export matching',
        outcome: '+18% margin visibility across the trade chain',
    },
    {
        name: 'Finance',
        challenge: 'Manual reconciliation and slow credit decisioning',
        capability: 'Risk scoring, fraud detection, automated reconciliation',
        workflow: 'Transaction ingest → risk agent → approval routing',
        outcome: 'Days-to-minutes on credit and reconciliation cycles',
    },
    {
        name: 'Government',
        challenge: 'Siloed departments and paper-based case processing',
        capability: 'Policy reasoning, citizen case triage, audit trails',
        workflow: 'Application intake → eligibility agent → officer review',
        outcome: 'Faster public service delivery with full auditability',
    },
    {
        name: 'Healthcare',
        challenge: 'Clinical documentation burden and referral delays',
        capability: 'Clinical summarization, triage, scheduling coordination',
        workflow: 'Patient intake → triage agent → specialist routing',
        outcome: 'Reduced wait times, more time back with patients',
    },
    {
        name: 'Construction',
        challenge: 'Disconnected site data and reactive project management',
        capability: 'Progress tracking, procurement forecasting, safety flags',
        workflow: 'Site report → planning agent → procurement trigger',
        outcome: 'Fewer delays, tighter cost and schedule control',
    },
    {
        name: 'Logistics',
        challenge: 'Low visibility across multi-party shipping networks',
        capability: 'Route optimization, customs prediction, exception handling',
        workflow: 'Shipment event → logistics agent → carrier coordination',
        outcome: 'On-time delivery gains and fewer manual escalations',
    },
    {
        name: 'Manufacturing',
        challenge: 'Unplanned downtime and brittle supplier coordination',
        capability: 'Predictive maintenance, quality inspection, supplier sync',
        workflow: 'Sensor signal → maintenance agent → work order',
        outcome: 'Higher uptime, tighter supplier lead times',
    },
    {
        name: 'Education',
        challenge: 'One-size-fits-all learning and administrative overload',
        capability: 'Personalized pathways, grading assistance, enrollment ops',
        workflow: 'Learner profile → planning agent → adaptive pathway',
        outcome: 'Better outcomes with less administrative load',
    },
    {
        name: 'Retail',
        challenge: 'Inventory blind spots and inconsistent customer service',
        capability: 'Demand forecasting, personalization, support automation',
        workflow: 'Demand signal → inventory agent → replenishment',
        outcome: 'Fewer stockouts, higher customer satisfaction',
    },
].map((ind) => ({ ...ind, icon: icons[ind.name] }));

const flipped = ref<Set<number>>(new Set());
function toggle(i: number) {
    flipped.value.has(i) ? flipped.value.delete(i) : flipped.value.add(i);
    flipped.value = new Set(flipped.value);
}
</script>

<template>
    <section id="industries" class="relative py-32 sm:py-40">
        <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
                <p v-reveal class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Vertical Industries</p>
                <h2 v-reveal="{ delay: 0.08 }" class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                    Built to Go Deep, Industry by Industry
                </h2>
                <p v-reveal="{ delay: 0.16 }" class="mt-6 text-base leading-relaxed text-white/50 sm:text-lg">
                    Tap a card to see the challenge, the agentic response, and the outcome it produces.
                </p>
            </div>

            <div class="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <button
                    v-for="(ind, i) in industries"
                    :key="ind.name"
                    v-reveal="{ delay: 0.04 * (i % 3) }"
                    class="group h-52 text-left [perspective:1200px]"
                    @click="toggle(i)"
                >
                    <div
                        class="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
                        :class="flipped.has(i) ? '[transform:rotateY(180deg)]' : ''"
                    >
                        <!-- front -->
                        <div class="glass absolute inset-0 flex flex-col rounded-2xl p-5 [backface-visibility:hidden]">
                            <div class="flex items-center justify-between">
                                <span
                                    class="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-aurora-cyan [&>svg]:h-4 [&>svg]:w-4"
                                    v-html="`<svg viewBox=&quot;0 0 24 24&quot; fill=&quot;none&quot; stroke=&quot;currentColor&quot; stroke-width=&quot;1.6&quot; stroke-linecap=&quot;round&quot; stroke-linejoin=&quot;round&quot;>${ind.icon}</svg>`"
                                ></span>
                                <span class="text-white/30 transition group-hover:text-aurora-cyan">+</span>
                            </div>
                            <div class="mt-3 min-w-0">
                                <h3 class="font-display text-base text-white">{{ ind.name }}</h3>
                                <p class="mt-1 line-clamp-2 text-xs leading-snug text-white/45">{{ ind.challenge }}</p>
                            </div>
                        </div>

                        <!-- back -->
                        <div
                            class="glass-strong absolute inset-0 flex flex-col justify-center gap-2.5 rounded-2xl p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                        >
                            <div class="min-w-0">
                                <p class="text-[10px] uppercase tracking-[0.2em] text-aurora-cyan/70">Capability</p>
                                <p class="mt-1 line-clamp-2 text-xs leading-snug text-white/70">{{ ind.capability }}</p>
                            </div>
                            <div class="min-w-0">
                                <p class="text-[10px] uppercase tracking-[0.2em] text-aurora-cyan/70">Workflow</p>
                                <p class="mt-1 line-clamp-2 text-xs leading-snug text-white/70">{{ ind.workflow }}</p>
                            </div>
                            <div class="min-w-0">
                                <p class="text-[10px] uppercase tracking-[0.2em] text-aurora-cyan/70">Outcome</p>
                                <p class="mt-1 line-clamp-2 text-xs leading-snug text-white/70">{{ ind.outcome }}</p>
                            </div>
                        </div>
                    </div>
                </button>
            </div>
        </div>
    </section>
</template>
