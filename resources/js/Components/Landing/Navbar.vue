<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3';
import { ref } from 'vue';

defineProps<{
    canLogin?: boolean;
    canRegister?: boolean;
}>();

const page = usePage();
const mobileOpen = ref(false);

const links = [
    { href: '/', label: 'Home' },
    { href: '#vision', label: 'Platform' },
    { href: '#architecture', label: 'Architecture' },
    { href: '#industries', label: 'Industries' },
    { href: '#bean-origin', label: 'Bean Origin' },
    { href: '#marketplace', label: 'Marketplace' },
];
</script>

<template>
    <header class="sticky top-0 z-50 w-full bg-space-950">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav class="flex items-center justify-between py-4">
                <Link href="/" class="flex items-center gap-2.5">
                    <img src="/logo/logo-dark.png" alt="Deepware" class="h-8 w-auto" />
                    <span class="font-display text-2xl font-bold tracking-tight text-white">Deepware</span>
                </Link>

                <div class="hidden items-center gap-8 lg:flex">
                    <component
                        :is="link.href.startsWith('#') ? 'a' : Link"
                        v-for="link in links"
                        :key="link.href"
                        :href="link.href"
                        class="text-sm text-white/60 transition hover:text-white"
                    >
                        {{ link.label }}
                    </component>
                </div>

                <div class="hidden items-center gap-3 lg:flex">
                    <template v-if="page.props.auth?.user">
                        <Link
                            :href="route('dashboard')"
                            class="rounded-full px-4 py-2 text-sm text-white/80 transition hover:text-white"
                        >
                            Dashboard
                        </Link>
                    </template>
                    <template v-else>
                        <Link
                            v-if="canLogin"
                            :href="route('login')"
                            class="rounded-full px-4 py-2 text-sm text-white/70 transition hover:text-white"
                        >
                            Sign in
                        </Link>
                        <Link
                            v-if="canRegister"
                            v-magnetic
                            :href="route('register')"
                            class="rounded-full bg-aurora-blue px-5 py-2 text-sm font-medium text-white transition hover:bg-aurora-indigo"
                        >
                            Get access
                        </Link>
                    </template>
                </div>

                <button
                    class="flex h-9 w-9 items-center justify-center rounded-full text-white/80 lg:hidden"
                    aria-label="Toggle menu"
                    @click="mobileOpen = !mobileOpen"
                >
                    <svg v-if="!mobileOpen" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                        <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                    <svg v-else class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                        <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>
            </nav>

            <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-2"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 -translate-y-2"
            >
                <div v-if="mobileOpen" class="bg-space-950 p-4 lg:hidden">
                    <div class="flex flex-col gap-1">
                        <component
                            :is="link.href.startsWith('#') ? 'a' : Link"
                            v-for="link in links"
                            :key="link.href"
                            :href="link.href"
                            class="rounded-lg px-3 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
                            @click="mobileOpen = false"
                        >
                            {{ link.label }}
                        </component>
                    </div>
                    <div class="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
                        <template v-if="page.props.auth?.user">
                            <Link :href="route('dashboard')" class="flex-1 rounded-full px-4 py-2 text-center text-sm text-white/80">
                                Dashboard
                            </Link>
                        </template>
                        <template v-else>
                            <Link v-if="canLogin" :href="route('login')" class="flex-1 rounded-full px-4 py-2 text-center text-sm text-white/70">
                                Sign in
                            </Link>
                            <Link
                                v-if="canRegister"
                                :href="route('register')"
                                class="flex-1 rounded-full bg-white px-4 py-2 text-center text-sm font-medium text-space-950"
                            >
                                Get access
                            </Link>
                        </template>
                    </div>
                </div>
            </Transition>
        </div>
    </header>
</template>
