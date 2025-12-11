// app/(app)/home.tsx
import Button from '@/components/ui/button';
import { useThemeStore } from '@/stores/themeStore';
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

const MOCK_TRIPS = [
    {
        id: '1',
        title: 'Kyoto Cherry Escape',
        subtitle: 'Japan • 7 days',
        cover:
            'https://images.unsplash.com/photo-1545569341-9eb8b30979d3?auto=format&fit=crop&w=900&q=80',
    },
    {
        id: '2',
        title: 'Bali Summer Trip',
        subtitle: 'Indonesia • 5 days',
        cover:
            'https://images.unsplash.com/photo-1500534314211-0a24cd3c5a5a?auto=format&fit=crop&w=900&q=80',
    },
];

export default function HomeScreen() {
    const { theme } = useThemeStore();
    const router = useRouter();

    const goToCreateTrip = () => {
        router.push('/(app)/trip/create');
    };

    const openTrip = (id: string) => {
        router.push(`/(app)/trip/${id}`);
    };

    return (
        <SafeAreaView
            style={[
                styles.safeArea,
                { backgroundColor: theme.colors.background || '#FFFFFF' },
            ]}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* HEADER */}
                <View style={styles.header}>
                    <View>
                        <Text
                            style={[
                                styles.heading,
                                { color: theme.colors.text || '#111827' },
                            ]}
                        >
                            My Adventures
                        </Text>
                        <Text
                            style={[
                                styles.subheading,
                                {
                                    color:
                                        theme.colors.textSecondary ||
                                        '#6B7280',
                                },
                            ]}
                        >
                            Plan, explore & remember every trip.
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={goToCreateTrip}
                    >
                        <Ionicons
                            name="add"
                            size={22}
                            color={theme.colors.primary || '#F9735B'}
                        />
                    </TouchableOpacity>
                </View>

                {/* NEXT TRIP CARD */}
                {MOCK_TRIPS.length > 0 && (
                    <TouchableOpacity
                        style={styles.featuredTripWrapper}
                        onPress={() => openTrip(MOCK_TRIPS[0].id)}
                        activeOpacity={0.9}
                    >
                        <ImageBackground
                            source={{ uri: MOCK_TRIPS[0].cover }}
                            style={styles.featuredCard}
                            imageStyle={styles.featuredImage}
                        >
                            <View style={styles.featuredOverlay} />
                            <View style={styles.featuredContent}>
                                <Text style={styles.featuredLabel}>
                                    Upcoming Trip
                                </Text>
                                <Text style={styles.featuredTitle}>
                                    {MOCK_TRIPS[0].title}
                                </Text>
                                <Text style={styles.featuredSubtitle}>
                                    {MOCK_TRIPS[0].subtitle}
                                </Text>
                            </View>
                        </ImageBackground>
                    </TouchableOpacity>
                )}

                {/* LISTA DE TRIPS */}
                <View style={styles.listHeader}>
                    <Text
                        style={[
                            styles.listTitle,
                            { color: theme.colors.text || '#111827' },
                        ]}
                    >
                        All Trips
                    </Text>
                    <Text
                        style={[
                            styles.listCount,
                            {
                                color:
                                    theme.colors.textSecondary || '#9CA3AF',
                            },
                        ]}
                    >
                        {MOCK_TRIPS.length} total
                    </Text>
                </View>

                {MOCK_TRIPS.map((trip) => (
                    <TouchableOpacity
                        key={trip.id}
                        style={styles.tripCard}
                        onPress={() => openTrip(trip.id)}
                        activeOpacity={0.85}
                    >
                        <ImageBackground
                            source={{ uri: trip.cover }}
                            style={styles.tripCardImage}
                            imageStyle={styles.tripCardImageInner}
                        >
                            <View style={styles.tripCardOverlay} />
                        </ImageBackground>

                        <View style={styles.tripCardInfo}>
                            <Text
                                style={[
                                    styles.tripTitle,
                                    { color: theme.colors.text || '#111827' },
                                ]}
                            >
                                {trip.title}
                            </Text>
                            <Text
                                style={[
                                    styles.tripSubtitle,
                                    {
                                        color:
                                            theme.colors.textSecondary ||
                                            '#6B7280',
                                    },
                                ]}
                            >
                                {trip.subtitle}
                            </Text>
                        </View>

                        <Ionicons
                            name="chevron-forward"
                            size={18}
                            color={theme.colors.textSecondary || '#9CA3AF'}
                        />
                    </TouchableOpacity>
                ))}

                {/* BOTÃO CRIAR TRIP */}
                <View style={{ marginTop: 24, marginBottom: 24 }}>
                    <Button title="Create New Trip" onPress={goToCreateTrip} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 24,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    heading: { fontSize: 22, fontWeight: '700' },
    subheading: { marginTop: 4, fontSize: 13 },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },
    featuredTripWrapper: {
        marginBottom: 24,
    },
    featuredCard: {
        height: 200,
        borderRadius: 24,
        overflow: 'hidden',
        justifyContent: 'flex-end',
    },
    featuredImage: { borderRadius: 24 },
    featuredOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.35)',
    },
    featuredContent: {
        padding: 16,
    },
    featuredLabel: {
        color: '#FCD34D',
        fontSize: 12,
        fontWeight: '600',
        marginBottom: 4,
    },
    featuredTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
    },
    featuredSubtitle: {
        color: '#E5E7EB',
        fontSize: 13,
        marginTop: 2,
    },
    listHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    listTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    listCount: {
        fontSize: 12,
    },
    tripCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        gap: 10,
    },
    tripCardImage: {
        width: 60,
        height: 60,
    },
    tripCardImageInner: { borderRadius: 14 },
    tripCardOverlay: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 14,
    },
    tripCardInfo: {
        flex: 1,
    },
    tripTitle: {
        fontSize: 14,
        fontWeight: '600',
    },
    tripSubtitle: {
        marginTop: 2,
        fontSize: 12,
    },
});
