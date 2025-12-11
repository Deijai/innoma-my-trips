// app/(app)/trip/[tripId]/notes.tsx
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_TRIP = {
    title: 'Kyoto Sakura Escape',
    location: 'Kyoto, Japan',
    cover:
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d3?auto=format&fit=crop&w=900&q=80',
};

export default function TripNotesScreen() {
    const { tripId } = useLocalSearchParams<{ tripId: string }>();
    const router = useRouter();

    const [notes, setNotes] = useState<string>(
        'Packing list:\n- Camera\n- Power bank\n- Comfortable shoes\n\nThings to remember:\n- Buy JR Pass\n- Check temple opening hours'
    );
    const [checklist, setChecklist] = useState([
        { id: '1', label: 'Book flights', done: true },
        { id: '2', label: 'Reserve hotel', done: false },
        { id: '3', label: 'Buy travel insurance', done: false },
    ]);

    const toggleItem = (id: string) => {
        setChecklist((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, done: !item.done } : item
            )
        );
    };

    const goBack = () => router.back();
    const goToTimeline = () => router.replace(`/(app)/trip/${tripId}`);
    const goToMap = () => router.replace(`/(app)/trip/${tripId}/map`);
    const goToGallery = () => router.replace(`/(app)/trip/${tripId}/gallery`);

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
                            <Text style={styles.heroLabel}>Notes & Checklist</Text>
                            <Text style={styles.heroTitle}>
                                {MOCK_TRIP.title}
                            </Text>
                            <Text style={styles.heroSubtitle}>
                                {MOCK_TRIP.location}
                            </Text>
                        </View>
                    </ImageBackground>
                </View>

                {/* TABS */}
                <View style={styles.tabsWrapper}>
                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToTimeline}
                    >
                        <Text style={styles.tabInactiveText}>Timeline</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToMap}
                    >
                        <Text style={styles.tabInactiveText}>Map</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.tabInactive}
                        onPress={goToGallery}
                    >
                        <Text style={styles.tabInactiveText}>Gallery</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.tabActive}>
                        <Text style={styles.tabActiveText}>Notes</Text>
                    </TouchableOpacity>
                </View>

                {/* NOTES */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Trip Notes</Text>
                    <View style={styles.notesBox}>
                        <TextInput
                            style={styles.notesInput}
                            multiline
                            value={notes}
                            onChangeText={setNotes}
                            textAlignVertical="top"
                        />
                    </View>
                </View>

                {/* CHECKLIST */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Checklist</Text>
                    <View style={styles.checklistBox}>
                        {checklist.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.checkItem}
                                onPress={() => toggleItem(item.id)}
                                activeOpacity={0.8}
                            >
                                <View
                                    style={[
                                        styles.checkCircle,
                                        item.done && styles.checkCircleDone,
                                    ]}
                                >
                                    {item.done && (
                                        <Ionicons
                                            name="checkmark"
                                            size={14}
                                            color="#FFFFFF"
                                        />
                                    )}
                                </View>
                                <Text
                                    style={[
                                        styles.checkLabel,
                                        item.done && styles.checkLabelDone,
                                    ]}
                                >
                                    {item.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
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
    section: {
        marginHorizontal: 20,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 8,
        color: '#111827',
    },
    notesBox: {
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        backgroundColor: '#F9FAFB',
        padding: 12,
        minHeight: 120,
    },
    notesInput: {
        fontSize: 14,
        color: '#111827',
    },
    checklistBox: {
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        backgroundColor: '#FFFFFF',
        paddingVertical: 8,
    },
    checkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    checkCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
        backgroundColor: '#FFFFFF',
    },
    checkCircleDone: {
        backgroundColor: '#F9735B',
        borderColor: '#F9735B',
    },
    checkLabel: {
        fontSize: 14,
        color: '#111827',
    },
    checkLabelDone: {
        color: '#9CA3AF',
        textDecorationLine: 'line-through',
    },
});
