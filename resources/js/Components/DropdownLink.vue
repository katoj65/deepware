<script setup>
import { Link } from '@inertiajs/vue3';

defineProps({
    href: String,
    as: String,
});
</script>

<template>
    <div>
        <button v-if="as == 'button'" type="submit" class="block w-full px-4 py-2 text-start text-sm leading-5 text-white/70 transition duration-150 ease-in-out hover:bg-white/5 hover:text-white focus:bg-white/5 focus:outline-none">
            <slot />
        </button>

        <a v-else-if="as =='a'" :href="href" class="block px-4 py-2 text-sm leading-5 text-white/70 transition duration-150 ease-in-out hover:bg-white/5 hover:text-white focus:bg-white/5 focus:outline-none">
            <slot />
        </a>

        <Link v-else :href="href" class="block px-4 py-2 text-sm leading-5 text-white/70 transition duration-150 ease-in-out hover:bg-white/5 hover:text-white focus:bg-white/5 focus:outline-none">
            <slot />
        </Link>
    </div>
</template>
