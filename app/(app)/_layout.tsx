// app/(app)/_layout.tsx
import { Slot } from 'expo-router';
import React from 'react';

export default function AppLayout() {
    // Aqui quem manda são os _layout.tsx internos:
    // - (tabs)/_layout.tsx -> Tabs
    // - trip/* -> Stack padrão
    // - settings/* -> Stack padrão
    return <Slot />;
}
