<script setup>
import { Head, Link, useForm } from '@inertiajs/vue3';

defineProps({
    canResetPassword: Boolean,
    status: String,
});

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

const submit = () => {
    form.transform(data => ({
        ...data,
        remember: form.remember ? 'on' : '',
    })).post(route('login'), {
        onFinish: () => form.reset('password'),
    });
};
</script>

<template>
    <Head title="Log in" />

    <div class="landing relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
        <div class="landing-grid absolute inset-0"></div>
        <div class="aurora-blob left-[-15%] top-[-10%] h-[480px] w-[480px] animate-aurora bg-aurora-blue/30"></div>
        <div class="aurora-blob right-[-15%] bottom-[-15%] h-[480px] w-[480px] animate-aurora bg-aurora-purple/25 [animation-delay:3s]"></div>

        <div class="relative w-full max-w-md">
            <div class="mb-8 flex justify-center">
                <Link href="/" class="flex items-center gap-2.5">
                    <img src="/logo/logo-dark.png" alt="Deepware" class="h-10 w-auto" />
                    <span class="font-display text-xl font-bold tracking-tight text-white">Deepware</span>
                </Link>
            </div>

            <div class="glass-strong rounded-3xl p-8 shadow-glass">
                <h1 class="font-display text-2xl font-medium tracking-tight text-white">Welcome back</h1>
                <p class="mt-2 text-sm text-white/50">Log in to your Deepware account.</p>

                <div v-if="status" class="mt-4 rounded-xl border border-aurora-cyan/30 bg-aurora-cyan/10 px-4 py-2.5 text-sm text-aurora-cyan">
                    {{ status }}
                </div>

                <form class="mt-8 flex flex-col gap-5" @submit.prevent="submit">
                    <div>
                        <label for="email" class="text-xs uppercase tracking-[0.15em] text-white/40">Email</label>
                        <input
                            id="email"
                            v-model="form.email"
                            type="email"
                            required
                            autofocus
                            autocomplete="username"
                            class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                        />
                        <p v-if="form.errors.email" class="mt-1.5 text-xs text-rose-400">{{ form.errors.email }}</p>
                    </div>

                    <div>
                        <label for="password" class="text-xs uppercase tracking-[0.15em] text-white/40">Password</label>
                        <input
                            id="password"
                            v-model="form.password"
                            type="password"
                            required
                            autocomplete="current-password"
                            class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                        />
                        <p v-if="form.errors.password" class="mt-1.5 text-xs text-rose-400">{{ form.errors.password }}</p>
                    </div>

                    <div class="flex items-center justify-between">
                        <label class="flex items-center gap-2 text-sm text-white/60">
                            <input
                                v-model="form.remember"
                                type="checkbox"
                                name="remember"
                                class="h-4 w-4 rounded border-white/20 bg-white/5 text-aurora-blue focus:ring-aurora-cyan/50 focus:ring-offset-0"
                            />
                            Remember me
                        </label>

                        <Link v-if="canResetPassword" :href="route('password.request')" class="text-sm text-white/50 underline-offset-4 transition hover:text-white hover:underline">
                            Forgot password?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        :disabled="form.processing"
                        class="mt-2 inline-flex items-center justify-center rounded-full bg-aurora-blue px-7 py-3 text-sm font-medium text-white transition hover:bg-aurora-indigo disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {{ form.processing ? 'Logging in...' : 'Log in' }}
                    </button>
                </form>

                <p class="mt-8 text-center text-sm text-white/40">
                    Don't have an account?
                    <Link :href="route('register')" class="text-white/80 underline-offset-4 transition hover:text-white hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
    </div>
</template>
