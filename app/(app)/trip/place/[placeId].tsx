// app/(app)/trip/place/[placeId].tsx
import Button from '@/components/ui/button';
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

const MOCK_PLACE = {
    id: 'p1',
    name: 'Fushimi Inari Taisha',
    category: 'Temple',
    day: 2,
    address: '68 Fukakusa Yabunouchicho, Fushimi Ward, Kyoto',
    photo:
        'https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=900&q=80',
};

export default function PlaceDetailScreen() {
    const { placeId } = useLocalSearchParams<{ placeId: string }>();
    const router = useRouter();

    const goBack = () => router.back();
    const handleSaveFavorite = () => {
        // TODO
    };
    const handleRemove = () => {
        // TODO
        router.back();
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* HERO IMAGE */}
                <View style={styles.heroWrapper}>
                    <ImageBackground
                        source={{ uri: MOCK_PLACE.photo }}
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
                                    name="heart-outline"
                                    size={18}
                                    color="#fff"
                                />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.heroContent}>
                            <Text style={styles.heroCategory}>
                                Day {MOCK_PLACE.day} • {MOCK_PLACE.category}
                            </Text>
                            <Text style={styles.heroTitle}>
                                {MOCK_PLACE.name}
                            </Text>
                        </View>
                    </ImageBackground>
                </View>

                {/* INFO */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Address</Text>
                    <Text style={styles.sectionText}>{MOCK_PLACE.address}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Added to trip</Text>
                    <Text style={styles.sectionText}>
                        Kyoto Sakura Escape
                    </Text>
                </View>

                {/* MAP MOCK */}
                <View style={styles.mapPreview}>
                    <Ionicons
                        name="map-outline"
                        size={40}
                        color="#9CA3AF"
                        style={{ marginBottom: 8 }}
                    />
                    <Text style={styles.mapTitle}>Map preview</Text>
                    <Text style={styles.mapSubtitle}>
                        Show this location on your favorite maps app.
                    </Text>
                </View>

                {/* ACTIONS */}
                <View style={styles.actions}>
                    <Button
                        title="Save to favorites"
                        iconName="heart-outline"
                        onPress={handleSaveFavorite}
                    />

                    <TouchableOpacity
                        style={styles.removeButton}
                        onPress={handleRemove}
                    >
                        <Text style={styles.removeText}>Remove from trip</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ height: 32 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContent: { paddingBottom: 24 },
    heroWrapper: {
        marginHorizontal: 16,
        marginTop: 8,
        marginBottom: 16,
    },
    heroBackground: {
        height: 260,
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
    heroCategory: {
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
    section: {
        marginHorizontal: 20,
        marginBottom: 12,
    },
    sectionLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#6B7280',
        marginBottom: 2,
    },
    sectionText: {
        fontSize: 14,
        color: '#111827',
    },
    mapPreview: {
        marginHorizontal: 20,
        marginTop: 8,
        marginBottom: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        backgroundColor: '#F9FAFB',
        padding: 16,
        alignItems: 'center',
    },
    mapTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
    },
    mapSubtitle: {
        marginTop: 4,
        fontSize: 13,
        color: '#6B7280',
        textAlign: 'center',
    },
    actions: {
        marginHorizontal: 20,
        gap: 12,
    },
    removeButton: {
        marginTop: 4,
        alignSelf: 'center',
    },
    removeText: {
        fontSize: 13,
        color: '#EF4444',
        fontWeight: '500',
    },
});
