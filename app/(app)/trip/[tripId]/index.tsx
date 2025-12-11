// app/(app)/trip/[tripId]/index.tsx
import Button from '@/components/ui/button';
import { useThemeStore } from '@/stores/themeStore';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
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
    title: 'Kyoto Sakura Escape',
    location: 'Kyoto, Japan',
    days: 7,
    cover:
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d3?auto=format&fit=crop&w=900&q=80',
};

const MOCK_TIMELINE = [
    {
        day: 1,
        label: 'Arrival & Check-in',
        items: ['Hotel check-in', 'Evening walk around Gion', 'Ramen dinner'],
    },
    {
        day: 2,
        label: 'Temples & Shrines',
        items: ['Fushimi Inari', 'Kiyomizu-dera', 'Tea ceremony'],
    },
];

export default function TripTimelineScreen() {
    const { theme } = useThemeStore();
    const { tripId } = useLocalSearchParams<{ tripId: string }>();
    const router = useRouter();

    const goBack = () => router.back();
    const goToMap = () => router.push(`/(app)/trip/${tripId}/map`);
    const goToGallery = () => router.push(`/(app)/trip/${tripId}/gallery`);
    const goToNotes = () => router.push(`/(app)/trip/${tripId}/notes`);
    const goToAddPlace = () => router.push('/(app)/trip/place/add');

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* HERO COM IMAGEM */}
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
                            <Text style={styles.heroLabel}>Upcoming Trip</Text>
                            <Text style={styles.heroTitle}>
                                {MOCK_TRIP.title}
                            </Text>
                            <Text style={styles.heroSubtitle}>
                                {MOCK_TRIP.location} • {MOCK_TRIP.days} days
                            </Text>
                        </View>
                    </ImageBackground>
                </View>

                {/* TOP TABS CUSTOM */}
                <View style={styles.tabsWrapper}>
                    <TouchableOpacity style={styles.tabActive}>
                        <Text style={styles.tabActiveText}>Timeline</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.tabInactive} onPress={goToMap}>
                        <Text style={styles.tabInactiveText}>Map</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToGallery}
                    >
                        <Text style={styles.tabInactiveText}>Gallery</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToNotes}
                    >
                        <Text style={styles.tabInactiveText}>Notes</Text>
                    </TouchableOpacity>
                </View>

                {/* TIMELINE */}
                <View style={styles.timelineWrapper}>
                    {MOCK_TIMELINE.map((day) => (
                        <View key={day.day} style={styles.timelineDay}>
                            <View style={styles.timelineDayHeader}>
                                <Text style={styles.timelineDayLabel}>
                                    Day {day.day}
                                </Text>
                                <Text style={styles.timelineDayTitle}>
                                    {day.label}
                                </Text>
                            </View>

                            {day.items.map((item, index) => (
                                <View key={index} style={styles.timelineItem}>
                                    <View style={styles.timelineBullet} />
                                    <Text style={styles.timelineItemText}>
                                        {item}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    ))}
                </View>

                {/* BOTÃO ADD PLACE */}
                <View style={{ marginTop: 24, marginBottom: 32 }}>
                    <Button
                        title="Add visited place"
                        iconName="add"
                        onPress={goToAddPlace}
                    />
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
        paddingBottom: 16,
    },
    heroWrapper: {
        marginHorizontal: 16,
        marginTop: 8,
        marginBottom: 12,
    },
    heroBackground: {
        height: 220,
        borderRadius: 24,
        overflow: 'hidden',
    },
    heroImage: {
        borderRadius: 24,
    },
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

    tabsWrapper: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        borderRadius: 999,
        padding: 4,
        marginHorizontal: 16,
        marginBottom: 16,
    },
    tabActive: {
        flex: 1,
        borderRadius: 999,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
    },
    tabActiveText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#F9735B',
    },
    tabInactive: {
        flex: 1,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
    },
    tabInactiveText: {
        fontSize: 13,
        color: '#9CA3AF',
        fontWeight: '500',
    },

    timelineWrapper: {
        marginHorizontal: 20,
        marginTop: 4,
    },
    timelineDay: {
        marginBottom: 16,
    },
    timelineDayHeader: {
        marginBottom: 8,
    },
    timelineDayLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#F9735B',
    },
    timelineDayTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
    },
    timelineItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        marginBottom: 4,
    },
    timelineBullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#F9735B',
        marginTop: 6,
    },
    timelineItemText: {
        flex: 1,
        fontSize: 13,
        color: '#4B5563',
    },
});
