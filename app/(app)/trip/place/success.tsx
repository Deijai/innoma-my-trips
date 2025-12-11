// app/(app)/trip/place/success.tsx
import Button from '@/components/ui/button';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PlaceSuccessScreen() {
    const router = useRouter();

    const handleViewTrip = () => {
        // mock: volta para home ou uma trip específica
        router.replace('/(app)/home');
    };

    const handleAddAnother = () => {
        router.replace('/(app)/trip/place/add');
    };

    return (
        <LinearGradient colors={['#FFEFE4', '#FFFFFF']} style={{ flex: 1 }}>
            <SafeAreaView style={styles.safeArea}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    <View style={styles.card}>
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80',
                            }}
                            style={styles.image}
                        />

                        <Text style={styles.title}>Memory Saved!</Text>
                        <Text style={styles.subtitle}>
                            Your visited place has been added to this trip. You
                            can always edit or remove it later.
                        </Text>

                        <View style={{ width: '100%', marginTop: 20, gap: 12 }}>
                            <Button
                                title="View in trip"
                                iconName="map-outline"
                                onPress={handleViewTrip}
                            />
                            <Button
                                transparent
                                title="Add another place"
                                onPress={handleAddAnother}
                            />
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 48,
        paddingBottom: 32,
        justifyContent: 'center',
    },
    card: {
        borderRadius: 24,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 20,
        alignItems: 'center',

        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.06,
        shadowRadius: 16,
        elevation: 4,
    },
    image: {
        width: '100%',
        height: 160,
        borderRadius: 18,
        marginBottom: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },
    subtitle: {
        marginTop: 6,
        fontSize: 13,
        color: '#6B7280',
        textAlign: 'center',
    },
});
