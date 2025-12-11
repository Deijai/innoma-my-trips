// app/(app)/profile.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';

export default function ProfileScreen() {
    const router = useRouter();
    const { user } = useAuthStore();

    const {
        theme,
        // ajusta esses nomes conforme teu themeStore
        isDark,
        toggleTheme,
    } = useThemeStore() as any;

    const avatar =
        user?.avatarUrl ||
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80';

    const name = user?.name || 'Jane Voyager';
    const email = user?.email || 'jane.voyager@example.com';

    const goToProfileSettings = () => {
        router.push('/(app)/settings/profile');
    };

    const goToSettings = () => {
        router.push('/(app)/settings');
    };

    const handleToggleTheme = () => {
        if (typeof toggleTheme === 'function') {
            toggleTheme();
        }
    };

    const backgroundColor = theme?.colors?.background || '#FFFFFF';
    const textColor = theme?.colors?.text || '#111827';
    const textSecondary = theme?.colors?.textSecondary || '#6B7280';

    return (
        <SafeAreaView
            style={[styles.safeArea, { backgroundColor }]}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* HEADER */}
                <View style={styles.header}>
                    <Text style={[styles.title, { color: textColor }]}>
                        Profile
                    </Text>

                    <TouchableOpacity
                        style={styles.settingsButton}
                        onPress={goToSettings}
                    >
                        <Ionicons
                            name="settings-outline"
                            size={20}
                            color={textColor}
                        />
                    </TouchableOpacity>
                </View>

                {/* CARD PRINCIPAL */}
                <View style={styles.card}>
                    <View style={styles.avatarWrapper}>
                        <Image source={{ uri: avatar }} style={styles.avatar} />
                    </View>

                    <Text style={[styles.name, { color: textColor }]}>
                        {name}
                    </Text>
                    <Text style={[styles.email, { color: textSecondary }]}>
                        {email}
                    </Text>

                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={goToProfileSettings}
                    >
                        <Ionicons
                            name="create-outline"
                            size={16}
                            color="#F9735B"
                        />
                        <Text style={styles.editText}>Edit profile</Text>
                    </TouchableOpacity>
                </View>

                {/* STATS MOCK */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>5</Text>
                        <Text style={styles.statLabel}>Trips planned</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>18</Text>
                        <Text style={styles.statLabel}>Places saved</Text>
                    </View>
                </View>

                {/* APPEARANCE / THEME */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: textColor }]}>
                        Appearance
                    </Text>

                    <View style={styles.themeRow}>
                        <View style={styles.themeInfo}>
                            <View style={styles.themeIcon}>
                                <Ionicons
                                    name={isDark ? 'moon' : 'sunny'}
                                    size={18}
                                    color="#F9735B"
                                />
                            </View>
                            <View style={styles.themeTextWrapper}>
                                <Text style={styles.themeTitle}>
                                    {isDark ? 'Dark mode' : 'Light mode'}
                                </Text>
                                <Text style={styles.themeSubtitle}>
                                    Tap the switch to toggle the theme
                                </Text>
                            </View>
                        </View>

                        <Switch
                            value={!!isDark}
                            onValueChange={handleToggleTheme}
                            thumbColor={isDark ? '#F9735B' : '#FFFFFF'}
                            trackColor={{
                                false: '#E5E7EB',
                                true: '#FED7AA',
                            }}
                        />
                    </View>
                </View>

                {/* QUICK LINKS */}
                <View style={styles.list}>
                    <Text style={[styles.listTitle, { color: textColor }]}>
                        Quick actions
                    </Text>

                    <TouchableOpacity
                        style={styles.listItem}
                        onPress={goToSettings}
                    >
                        <View style={styles.listIcon}>
                            <Ionicons
                                name="settings-outline"
                                size={18}
                                color="#F9735B"
                            />
                        </View>
                        <View style={styles.listTextWrapper}>
                            <Text style={styles.listItemTitle}>
                                Settings
                            </Text>
                            <Text style={styles.listItemSubtitle}>
                                Notifications, privacy, preferences
                            </Text>
                        </View>
                        <Ionicons
                            name="chevron-forward"
                            size={18}
                            color="#9CA3AF"
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.listItem}
                        onPress={() => router.push('/(auth)/profile-setup')}
                    >
                        <View style={styles.listIcon}>
                            <Ionicons
                                name="person-circle-outline"
                                size={18}
                                color="#F9735B"
                            />
                        </View>
                        <View style={styles.listTextWrapper}>
                            <Text style={styles.listItemTitle}>
                                Profile setup
                            </Text>
                            <Text style={styles.listItemSubtitle}>
                                Update photo, name and bio
                            </Text>
                        </View>
                        <Ionicons
                            name="chevron-forward"
                            size={18}
                            color="#9CA3AF"
                        />
                    </TouchableOpacity>
                </View>

                <View style={{ height: 32 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
    },
    settingsButton: {
        width: 32,
        height: 32,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },
    card: {
        alignItems: 'center',
        borderRadius: 24,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        paddingVertical: 20,
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    avatarWrapper: {
        width: 80,
        height: 80,
        borderRadius: 40,
        overflow: 'hidden',
        marginBottom: 12,
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
    },
    email: {
        fontSize: 13,
        marginTop: 2,
    },
    editButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 999,
        backgroundColor: '#FEF2F2',
        gap: 6,
    },
    editText: {
        fontSize: 13,
        color: '#F9735B',
        fontWeight: '500',
    },
    statsRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16,
    },
    statCard: {
        flex: 1,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        paddingVertical: 12,
        paddingHorizontal: 14,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },
    statLabel: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
    section: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 8,
    },
    themeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 10,
        gap: 10,
        justifyContent: 'space-between',
    },
    themeInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flex: 1,
    },
    themeIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#FEF2F2',
        alignItems: 'center',
        justifyContent: 'center',
    },
    themeTextWrapper: {
        flex: 1,
    },
    themeTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
    },
    themeSubtitle: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
    list: {
        marginTop: 4,
    },
    listTitle: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 8,
    },
    listItem: {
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
    listIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#FEF2F2',
        alignItems: 'center',
        justifyContent: 'center',
    },
    listTextWrapper: {
        flex: 1,
    },
    listItemTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
    },
    listItemSubtitle: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
});
