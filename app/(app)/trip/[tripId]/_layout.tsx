// app/(app)/trip/[tripId]/_layout.tsx
import { Stack } from 'expo-router';
import React from 'react';

export default function TripLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="index" />
            <Stack.Screen name="map" />
            <Stack.Screen name="gallery" />
            <Stack.Screen name="notes" />
        </Stack>
    );
}
