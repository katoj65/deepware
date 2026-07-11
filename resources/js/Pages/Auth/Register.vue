<script setup>
import { Head, Link, useForm } from '@inertiajs/vue3';

const form = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    terms: false,
});

const submit = () => {
    form.post(route('register'), {
        onFinish: () => form.reset('password', 'password_confirmation'),
    });
};
</script>

<template>
    <Head title="Register" />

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
                <h1 class="font-display text-2xl font-medium tracking-tight text-white">Create your account</h1>
                <p class="mt-2 text-sm text-white/50">Get started with Deepware.</p>

                <form class="mt-8 flex flex-col gap-5" @submit.prevent="submit">
                    <div>
                        <label for="name" class="text-xs uppercase tracking-[0.15em] text-white/40">Name</label>
                        <input
                            id="name"
                            v-model="form.name"
                            type="text"
                            required
                            autofocus
                            autocomplete="name"
                            class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                        />
                        <p v-if="form.errors.name" class="mt-1.5 text-xs text-rose-400">{{ form.errors.name }}</p>
                    </div>

                    <div>
                        <label for="email" class="text-xs uppercase tracking-[0.15em] text-white/40">Email</label>
                        <input
                            id="email"
                            v-model="form.email"
                            type="email"
                            required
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
                            autocomplete="new-password"
                            class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                        />
                        <p v-if="form.errors.password" class="mt-1.5 text-xs text-rose-400">{{ form.errors.password }}</p>
                    </div>

                    <div>
                        <label for="password_confirmation" class="text-xs uppercase tracking-[0.15em] text-white/40">Confirm Password</label>
                        <input
                            id="password_confirmation"
                            v-model="form.password_confirmation"
                            type="password"
                            required
                            autocomplete="new-password"
                            class="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/50 focus:bg-white/[0.07]"
                        />
                        <p v-if="form.errors.password_confirmation" class="mt-1.5 text-xs text-rose-400">{{ form.errors.password_confirmation }}</p>
                    </div>

                    <div v-if="$page.props.jetstream.hasTermsAndPrivacyPolicyFeature">
                        <label class="flex items-start gap-2 text-sm text-white/60">
                            <input
                                id="terms"
                                v-model="form.terms"
                                type="checkbox"
                                name="terms"
                                required
                                class="mt-0.5 h-4 w-4 rounded border-white/20 bg-white/5 text-aurora-blue focus:ring-aurora-cyan/50 focus:ring-offset-0"
                            />
                            <span>
                                I agree to the
                                <a target="_blank" :href="route('terms.show')" class="text-white/80 underline-offset-4 hover:text-white hover:underline">Terms of Service</a>
                                and
                                <a target="_blank" :href="route('policy.show')" class="text-white/80 underline-offset-4 hover:text-white hover:underline">Privacy Policy</a>
                            </span>
                        </label>
                        <p v-if="form.errors.terms" class="mt-1.5 text-xs text-rose-400">{{ form.errors.terms }}</p>
                    </div>

                    <button
                        type="submit"
                        :disabled="form.processing"
                        class="mt-2 inline-flex items-center justify-center rounded-full bg-aurora-blue px-7 py-3 text-sm font-medium text-white transition hover:bg-aurora-indigo disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {{ form.processing ? 'Creating account...' : 'Create account' }}
                    </button>
                </form>

                <p class="mt-8 text-center text-sm text-white/40">
                    Already registered?
                    <Link :href="route('login')" class="text-white/80 underline-offset-4 transition hover:text-white hover:underline">Log in</Link>
                </p>
            </div>
        </div>
    </div>
</template>
