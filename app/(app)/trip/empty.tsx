
// app/(app)/trip/empty.tsx
import Button from '@/components/ui/button';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_TRIP = {
    title: 'New Trip',
    location: 'Your next destination',
    cover:
        'https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=900&q=80',
};

export default function EmptyTripScreen() {
    const router = useRouter();

    const goBack = () => router.back();
    const goToAddPlace = () => router.push('/(app)/trip/place/add');

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* HERO */}
                <View style={styles.heroWrapper}>
                    <ImageBackground
                        source={{ uri: MOCK_TRIP.cover }}
                        style={styles.heroBackground}
                        imageStyle={styles.heroImage}
                    >
                        <View style={styles.heroOverlay} />

                        <View style={styles.heroTopBar}>
                            <TouchableOpacity
                                style={styles.heroIconButton}
                                onPress={goBack}
                            >
                                <Ionicons
                                    name="chevron-back"
                                    size={18}
                                    color="#fff"
                                />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.heroIconButton}>
                                <Ionicons
                                    name="ellipsis-horizontal"
                                    size={18}
                                    color="#fff"
                                />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.heroContent}>
                            <Text style={styles.heroLabel}>Trip Created</Text>
                            <Text style={styles.heroTitle}>
                                {MOCK_TRIP.title}
                            </Text>
                            <Text style={styles.heroSubtitle}>
                                {MOCK_TRIP.location}
                            </Text>
                        </View>
                    </ImageBackground>
                </View>

                {/* EMPTY CONTENT */}
                <View style={styles.emptyBox}>
                    <Ionicons
                        name="trail-sign-outline"
                        size={40}
                        color="#F9735B"
                    />
                    <Text style={styles.emptyTitle}>
                        This trip is empty (for now)
                    </Text>
                    <Text style={styles.emptySubtitle}>
                        Start by adding a place or activity to bring this
                        adventure to life.
                    </Text>

                    <View style={{ marginTop: 20, width: '100%' }}>
                        <Button
                            title="Add visited place"
                            iconName="add"
                            onPress={goToAddPlace}
                        />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContent: {
        paddingBottom: 24,
    },
    heroWrapper: {
        marginHorizontal: 16,
        marginTop: 8,
        marginBottom: 24,
    },
    heroBackground: {
        height: 220,
        borderRadius: 24,
        overflow: 'hidden',
    },
    heroImage: { borderRadius: 24 },
    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.35)',
    },
    heroTopBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        paddingTop: 14,
    },
    heroIconButton: {
        width: 32,
        height: 32,
        borderRadius: 999,
        backgroundColor: 'rgba(0,0,0,0.35)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroContent: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 16,
    },
    heroLabel: {
        color: '#FCD34D',
        fontSize: 12,
        fontWeight: '600',
        marginBottom: 4,
    },
    heroTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
    },
    heroSubtitle: {
        color: '#E5E7EB',
        fontSize: 13,
        marginTop: 2,
    },
    emptyBox: {
        marginHorizontal: 24,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        backgroundColor: '#F9FAFB',
        padding: 20,
        alignItems: 'center',
    },
    emptyTitle: {
        marginTop: 12,
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        textAlign: 'center',
    },
    emptySubtitle: {
        marginTop: 4,
        fontSize: 13,
        color: '#6B7280',
        textAlign: 'center',
    },
});
