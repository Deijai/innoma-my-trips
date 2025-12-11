// app/(app)/trip/create.tsx
import Button from '@/components/ui/button';
import { InputField } from '@/components/ui/InputField';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateTrip() {
    const router = useRouter();

    const [title, setTitle] = useState('');
    const [destination, setDestination] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const handleCreateJourney = () => {
        router.push('/(app)/trip/1'); // mock
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.headerButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="chevron-back" size={22} color="#1E293B" />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Create New Trip</Text>

                <TouchableOpacity style={styles.headerButton}>
                    <Ionicons name="ellipsis-horizontal" size={22} color="#1E293B" />
                </TouchableOpacity>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 140 }}
            >
                {/* COVER PHOTO */}
                <View style={styles.coverBox}>
                    <TouchableOpacity style={styles.coverButton}>
                        <View style={styles.coverIconCircle}>
                            <Ionicons name="camera" size={22} color="#F9735B" />
                        </View>
                        <Text style={styles.coverText}>Add Cover Photo</Text>
                    </TouchableOpacity>
                </View>

                {/* TRIP TITLE */}
                <View style={styles.section}>
                    <Text style={styles.label}>Trip Title</Text>
                    <InputField
                        placeholder="e.g., Italian Summer Escape"
                        value={title}
                        onChangeText={setTitle}
                        iconLeft="create-outline"
                    />
                </View>

                {/* DESTINATION */}
                <View style={styles.section}>
                    <Text style={styles.label}>Destination</Text>
                    <InputField
                        placeholder="Search destination..."
                        value={destination}
                        onChangeText={setDestination}
                        iconLeft="location-outline"
                    />
                </View>

                {/* DATES */}
                <View style={styles.dateRow}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.label}>Start Date</Text>

                        <TouchableOpacity style={styles.dateInput}>
                            <Ionicons
                                name="calendar-outline"
                                size={18}
                                color="#94A3B8"
                                style={{ marginRight: 6 }}
                            />
                            <Text style={styles.datePlaceholder}>
                                {startDate || "mm/dd/yyyy"}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View style={{ width: 12 }} />

                    <View style={{ flex: 1 }}>
                        <Text style={styles.label}>End Date</Text>

                        <TouchableOpacity style={styles.dateInput}>
                            <Ionicons
                                name="calendar-outline"
                                size={18}
                                color="#94A3B8"
                                style={{ marginRight: 6 }}
                            />
                            <Text style={styles.datePlaceholder}>
                                {endDate || "mm/dd/yyyy"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {/* BUTTON FIXO */}
            <View style={styles.footer}>
                <Button
                    title="Create Journey"
                    iconName="send"
                    onPress={handleCreateJourney}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },

    // HEADER
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 4,
        paddingBottom: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    headerButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
    },

    // COVER PHOTO
    coverBox: {
        marginTop: 20,
        marginHorizontal: 20,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderRadius: 14,
        borderColor: '#CBD5E1',
        paddingVertical: 34,
        backgroundColor: '#FFFFFF',
    },
    coverButton: {
        alignItems: 'center',
    },
    coverIconCircle: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#FFF1EC',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    coverText: {
        color: '#475569',
        fontSize: 14,
        fontWeight: '500',
    },

    // INPUTS
    section: {
        marginTop: 20,
        paddingHorizontal: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#475569',
        marginBottom: 6,
    },

    // DATE INPUTS
    dateRow: {
        flexDirection: 'row',
        marginTop: 20,
        paddingHorizontal: 20,
    },
    dateInput: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingVertical: 14,
        paddingHorizontal: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#CBD5E1',
    },
    datePlaceholder: {
        color: '#94A3B8',
        fontSize: 14,
    },

    // FOOTER BUTTON
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        backgroundColor: '#F8FAFC',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },
});
