<script setup lang="ts">
import { ref } from 'vue';

const icons: Record<string, string> = {
    'Customer Onboarding': '<circle cx="12" cy="8" r="3.2"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>',
    'Export Processing': '<rect x="3" y="9" width="12" height="10"/><path d="M9 9V5"/><path d="M6 8l3-3 3 3"/>',
    'Compliance Review': '<path d="M12 3l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    'Purchase Approvals': '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6"/><path d="M9 12h6"/>',
    'Warehouse Management': '<path d="M3 10l9-6 9 6"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
    'Supply Chain Coordination': '<rect x="3" y="8" width="8" height="8" rx="3"/><rect x="13" y="8" width="8" height="8" rx="3"/>',
    'Financial Reporting': '<path d="M3 17l5-5 4 4 8-9"/><path d="M3 20h18"/>',
    'Document Intelligence': '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9 13h6"/><path d="M9 17h6"/>',
};

const workflows = [
    { name: 'Customer Onboarding', steps: ['Intake', 'KYC Agent', 'Risk Scoring', 'Account Activated'] },
    { name: 'Export Processing', steps: ['Document Capture', 'Compliance Agent', 'Customs Filing', 'Shipment Cleared'] },
    { name: 'Compliance Review', steps: ['Policy Scan', 'Compliance Agent', 'Flag & Escalate', 'Human Approval'] },
    { name: 'Purchase Approvals', steps: ['Requisition', 'Finance Agent', 'Budget Check', 'Approved'] },
    { name: 'Warehouse Management', steps: ['Inventory Signal', 'Warehouse Agent', 'Stock Rebalance', 'Fulfilled'] },
    { name: 'Supply Chain Coordination', steps: ['Demand Forecast', 'Planning Agent', 'Supplier Sync', 'Orders Placed'] },
    { name: 'Financial Reporting', steps: ['Data Aggregation', 'Finance Agent', 'Variance Check', 'Report Issued'] },
    { name: 'Document Intelligence', steps: ['Upload', 'Extraction Agent', 'Structuring', 'Data Delivered'] },
].map((wf) => ({ ...wf, icon: icons[wf.name] }));

const active = ref(0);
</script>

<template>
    <section class="relative py-32 sm:py-40">
        <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
                <p v-reveal class="text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Agentic Workflows</p>
                <h2 v-reveal="{ delay: 0.08 }" class="mt-4 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
                    How Businesses Automate Real Work
                </h2>
                <p v-reveal="{ delay: 0.16 }" class="mt-6 text-base leading-relaxed text-white/50 sm:text-lg">
                    Select a workflow to see how agents carry it from intake to outcome.
                </p>
            </div>

            <div v-reveal="{ delay: 0.24 }" class="glass-strong mt-16 grid grid-cols-1 gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">
                <div class="flex flex-col gap-1">
                    <button
                        v-for="(wf, i) in workflows"
                        :key="wf.name"
                        class="flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition"
                        :class="active === i ? 'bg-white/10 text-white' : 'text-white/50 hover:bg-white/5 hover:text-white/80'"
                        @click="active = i"
                    >
                        <span class="flex items-center gap-3">
                            <span
                                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-aurora-cyan [&>svg]:h-4 [&>svg]:w-4"
                                v-html="`<svg viewBox=&quot;0 0 24 24&quot; fill=&quot;none&quot; stroke=&quot;currentColor&quot; stroke-width=&quot;1.6&quot; stroke-linecap=&quot;round&quot; stroke-linejoin=&quot;round&quot;>${wf.icon}</svg>`"
                            ></span>
                            {{ wf.name }}
                        </span>
                        <svg
                            class="h-3.5 w-3.5 shrink-0 transition-opacity"
                            :class="active === i ? 'opacity-100' : 'opacity-0'"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                        >
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                <div class="flex items-center justify-center rounded-2xl bg-white/[0.03] p-8">
                    <div class="flex w-full flex-col items-center gap-0 sm:flex-row sm:justify-between">
                        <template v-for="(step, si) in workflows[active].steps" :key="step">
                            <div class="glass flex flex-col items-center gap-2 rounded-xl px-4 py-4 text-center">
                                <span class="font-display text-xs text-white/85">{{ step }}</span>
                            </div>
                            <div
                                v-if="si < workflows[active].steps.length - 1"
                                class="relative my-3 h-6 w-px overflow-hidden bg-gradient-to-b from-transparent via-white/15 to-transparent sm:my-0 sm:h-px sm:w-10"
                            >
                                <div
                                    class="absolute inset-0 bg-[length:200%_100%] bg-gradient-to-r from-transparent via-aurora-cyan to-transparent animate-shimmer"
                                ></div>
                            </div>
                        </template>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
