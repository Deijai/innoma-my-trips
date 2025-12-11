// app/(app)/trips.tsx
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
        title: 'Kyoto Sakura Escape',
        subtitle: 'Upcoming • Mar 20 - Mar 27',
        cover:
            'https://images.unsplash.com/photo-1545569341-9eb8b30979d3?auto=format&fit=crop&w=900&q=80',
        status: 'upcoming',
    },
    {
        id: '2',
        title: 'Bali Summer Trip',
        subtitle: 'Past • Jul 01 - Jul 07',
        cover:
            'https://images.unsplash.com/photo-1500534314211-0a24cd3c5a5a?auto=format&fit=crop&w=900&q=80',
        status: 'past',
    },
];

export default function TripsScreen() {
    const { theme } = useThemeStore();
    const router = useRouter();

    const upcoming = MOCK_TRIPS.filter((t) => t.status === 'upcoming');
    const past = MOCK_TRIPS.filter((t) => t.status === 'past');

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
                    <Text
                        style={[
                            styles.title,
                            { color: theme.colors.text || '#111827' },
                        ]}
                    >
                        Trips
                    </Text>
                    <Text
                        style={[
                            styles.subtitle,
                            {
                                color:
                                    theme.colors.textSecondary || '#6B7280',
                            },
                        ]}
                    >
                        All your journeys in one place.
                    </Text>
                </View>

                {/* UPCOMING */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text
                            style={[
                                styles.sectionTitle,
                                {
                                    color:
                                        theme.colors.text || '#111827',
                                },
                            ]}
                        >
                            Upcoming
                        </Text>
                        <Text
                            style={[
                                styles.sectionCount,
                                {
                                    color:
                                        theme.colors.textSecondary ||
                                        '#9CA3AF',
                                },
                            ]}
                        >
                            {upcoming.length}
                        </Text>
                    </View>

                    {upcoming.length === 0 && (
                        <Text
                            style={[
                                styles.emptyText,
                                {
                                    color:
                                        theme.colors.textSecondary ||
                                        '#9CA3AF',
                                },
                            ]}
                        >
                            No upcoming trips yet.
                        </Text>
                    )}

                    {upcoming.map((trip) => (
                        <TouchableOpacity
                            key={trip.id}
                            style={styles.tripCard}
                            onPress={() => openTrip(trip.id)}
                            activeOpacity={0.88}
                        >
                            <ImageBackground
                                source={{ uri: trip.cover }}
                                style={styles.image}
                                imageStyle={styles.imageInner}
                            >
                                <View style={styles.imageOverlay} />
                            </ImageBackground>

                            <View style={styles.info}>
                                <Text
                                    style={[
                                        styles.tripTitle,
                                        {
                                            color:
                                                theme.colors.text ||
                                                '#111827',
                                        },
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
                                color={
                                    theme.colors.textSecondary || '#9CA3AF'
                                }
                            />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* PAST */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text
                            style={[
                                styles.sectionTitle,
                                {
                                    color:
                                        theme.colors.text || '#111827',
                                },
                            ]}
                        >
                            Past trips
                        </Text>
                        <Text
                            style={[
                                styles.sectionCount,
                                {
                                    color:
                                        theme.colors.textSecondary ||
                                        '#9CA3AF',
                                },
                            ]}
                        >
                            {past.length}
                        </Text>
                    </View>

                    {past.length === 0 && (
                        <Text
                            style={[
                                styles.emptyText,
                                {
                                    color:
                                        theme.colors.textSecondary ||
                                        '#9CA3AF',
                                },
                            ]}
                        >
                            No past trips yet.
                        </Text>
                    )}

                    {past.map((trip) => (
                        <TouchableOpacity
                            key={trip.id}
                            style={styles.tripCard}
                            onPress={() => openTrip(trip.id)}
                            activeOpacity={0.88}
                        >
                            <ImageBackground
                                source={{ uri: trip.cover }}
                                style={styles.image}
                                imageStyle={styles.imageInner}
                            >
                                <View style={styles.imageOverlayPast} />
                            </ImageBackground>

                            <View style={styles.info}>
                                <Text
                                    style={[
                                        styles.tripTitle,
                                        {
                                            color:
                                                theme.colors.text ||
                                                '#111827',
                                        },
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
                                color={
                                    theme.colors.textSecondary || '#9CA3AF'
                                }
                            />
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={{ height: 24 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 12,
    },
    header: {
        marginBottom: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
    },
    subtitle: {
        fontSize: 13,
        marginTop: 4,
    },
    section: {
        marginBottom: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '600',
    },
    sectionCount: {
        fontSize: 12,
    },
    emptyText: {
        fontSize: 13,
        fontStyle: 'italic',
    },
    tripCard: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 10,
        marginBottom: 8,
        gap: 10,
    },
    image: {
        width: 58,
        height: 58,
    },
    imageInner: {
        borderRadius: 14,
    },
    imageOverlay: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 14,
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    imageOverlayPast: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 14,
        backgroundColor: 'rgba(0,0,0,0.25)',
    },
    info: {
        flex: 1,
    },
    tripTitle: {
        fontSize: 14,
        fontWeight: '600',
    },
    tripSubtitle: {
        fontSize: 12,
        marginTop: 2,
    },
});
