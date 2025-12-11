// app/_layout.tsx
import {
    Slot,
    useRootNavigationState,
    useRouter,
    useSegments,
} from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    View,
} from 'react-native';

import { useAuthStore } from '@/stores/authStore';

export default function RootLayout() {
    const { user, isLoading } = useAuthStore();

    const segments = useSegments();
    const router = useRouter();
    const rootNavigationState = useRootNavigationState();

    const [hasMounted, setHasMounted] = useState(false);

    // garante que o componente montou antes de tentar navegar
    useEffect(() => {
        setHasMounted(true);
    }, []);

    useEffect(() => {
        // ainda não montou => não navega
        if (!hasMounted) return;

        // navegação raiz ainda não está pronta => não navega
        if (!rootNavigationState?.key) return;

        // ainda carregando o estado do auth (persist)
        if (isLoading) return;

        const inAuthGroup = segments[0] === '(auth)';

        if (!user && !inAuthGroup) {
            // usuário deslogado tentando ficar em (app) => manda pro onboarding
            router.replace('/(auth)/onboarding');
        } else if (user && inAuthGroup) {
            // usuário logado em grupo de auth => joga pro app
            router.replace('/(app)/home');
        }
    }, [hasMounted, rootNavigationState?.key, isLoading, user, segments, router]);

    // Enquanto:
    // - o layout ainda não montou, ou
    // - o navigation ainda não está pronto, ou
    // - o authStore ainda está carregando (rehidratação)
    // mostramos apenas uma telinha de loading
    if (!hasMounted || !rootNavigationState?.key || isLoading) {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#020617',
                }}
            >
                <ActivityIndicator size="large" color="#F9735B" />
            </View>
        );
    }

    // Aqui sim o RootLayout monta o Slot (navigator principal)
    return <Slot />;
}
