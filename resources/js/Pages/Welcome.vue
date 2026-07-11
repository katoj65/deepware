<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import Navbar from '@/Components/Landing/Navbar.vue';
import Hero from '@/Components/Landing/Hero.vue';
import VisionSection from '@/Components/Landing/VisionSection.vue';
import AgenticCards from '@/Components/Landing/AgenticCards.vue';
import ArchitectureSection from '@/Components/Landing/ArchitectureSection.vue';
import WorkflowsSection from '@/Components/Landing/WorkflowsSection.vue';
import IndustriesSection from '@/Components/Landing/IndustriesSection.vue';
import BeanOriginSection from '@/Components/Landing/BeanOriginSection.vue';
import WhyDeepware from '@/Components/Landing/WhyDeepware.vue';
import FounderSection from '@/Components/Landing/FounderSection.vue';
import MarketplaceSection from '@/Components/Landing/MarketplaceSection.vue';
import CTASection from '@/Components/Landing/CTASection.vue';
import Footer from '@/Components/Landing/Footer.vue';

defineProps<{
    canLogin?: boolean;
    canRegister?: boolean;
    laravelVersion?: string;
    phpVersion?: string;
}>();
</script>

<template>
    <Head title="Deepware Technologies: Agentic AI Infrastructure">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link href="https://fonts.bunny.net/css?family=space-grotesk:500,600,700|inter:400,500,600&display=swap" rel="stylesheet" />
    </Head>

    <div class="landing relative min-h-screen overflow-x-clip">
        <Navbar :can-login="canLogin" :can-register="canRegister" />

        <main>
            <Hero />
            <VisionSection />
            <AgenticCards />
            <ArchitectureSection />
            <WorkflowsSection />
            <IndustriesSection />
            <BeanOriginSection />
            <WhyDeepware />
            <FounderSection />
            <MarketplaceSection />
            <CTASection />
        </main>

        <Footer />
    </div>
</template>
