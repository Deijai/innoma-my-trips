// app/(app)/settings/index.tsx
import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
    const { theme } = useThemeStore();
    const { user, signOut } = useAuthStore();
    const router = useRouter();

    const goBack = () => router.back();
    const openProfileSettings = () => {
        router.push('/(app)/settings/profile');
    };

    const handleSignOut = async () => {
        await signOut();
        router.replace('/(auth)/onboarding');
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
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={goBack}
                    >
                        <Ionicons
                            name="chevron-back"
                            size={20}
                            color={theme.colors.text || '#111827'}
                        />
                    </TouchableOpacity>

                    <Text
                        style={[
                            styles.title,
                            { color: theme.colors.text || '#111827' },
                        ]}
                    >
                        Settings
                    </Text>

                    <View style={{ width: 32 }} />
                </View>

                {/* USER SUMMARY */}
                <View style={styles.userCard}>
                    <View style={styles.userIcon}>
                        <Ionicons
                            name="person-outline"
                            size={22}
                            color="#F9735B"
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.userName}>
                            {user?.name || 'Traveler'}
                        </Text>
                        <Text style={styles.userEmail}>
                            {user?.email || 'hello@example.com'}
                        </Text>
                    </View>
                </View>

                {/* SECTION: ACCOUNT */}
                <Text style={styles.sectionTitle}>Account</Text>

                <TouchableOpacity
                    style={styles.item}
                    onPress={openProfileSettings}
                >
                    <View style={styles.itemIcon}>
                        <Ionicons
                            name="person-circle-outline"
                            size={18}
                            color="#F9735B"
                        />
                    </View>
                    <View style={styles.itemTextWrapper}>
                        <Text style={styles.itemTitle}>Profile</Text>
                        <Text style={styles.itemSubtitle}>
                            Name, photo, bio & contact
                        </Text>
                    </View>
                    <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={theme.colors.textSecondary || '#9CA3AF'}
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.item}>
                    <View style={styles.itemIcon}>
                        <Ionicons
                            name="lock-closed-outline"
                            size={18}
                            color="#F9735B"
                        />
                    </View>
                    <View style={styles.itemTextWrapper}>
                        <Text style={styles.itemTitle}>Privacy & Security</Text>
                        <Text style={styles.itemSubtitle}>
                            Password, devices, data export
                        </Text>
                    </View>
                    <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={theme.colors.textSecondary || '#9CA3AF'}
                    />
                </TouchableOpacity>

                {/* SECTION: PREFERENCES */}
                <Text style={styles.sectionTitle}>Preferences</Text>

                <TouchableOpacity style={styles.item}>
                    <View style={styles.itemIcon}>
                        <Ionicons
                            name="notifications-outline"
                            size={18}
                            color="#F9735B"
                        />
                    </View>
                    <View style={styles.itemTextWrapper}>
                        <Text style={styles.itemTitle}>Notifications</Text>
                        <Text style={styles.itemSubtitle}>
                            Trip updates, reminders, suggestions
                        </Text>
                    </View>
                    <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={theme.colors.textSecondary || '#9CA3AF'}
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.item}>
                    <View style={styles.itemIcon}>
                        <Ionicons
                            name="earth-outline"
                            size={18}
                            color="#F9735B"
                        />
                    </View>
                    <View style={styles.itemTextWrapper}>
                        <Text style={styles.itemTitle}>Trip preferences</Text>
                        <Text style={styles.itemSubtitle}>
                            Currency, units & language
                        </Text>
                    </View>
                    <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={theme.colors.textSecondary || '#9CA3AF'}
                    />
                </TouchableOpacity>

                {/* SECTION: ABOUT */}
                <Text style={styles.sectionTitle}>About</Text>

                <TouchableOpacity style={styles.item}>
                    <View style={styles.itemIcon}>
                        <Ionicons
                            name="information-circle-outline"
                            size={18}
                            color="#F9735B"
                        />
                    </View>
                    <View style={styles.itemTextWrapper}>
                        <Text style={styles.itemTitle}>About Odyssea</Text>
                        <Text style={styles.itemSubtitle}>
                            Version 1.0.0 • Legal & licenses
                        </Text>
                    </View>
                    <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={theme.colors.textSecondary || '#9CA3AF'}
                    />
                </TouchableOpacity>

                {/* SIGN OUT */}
                <TouchableOpacity
                    style={styles.signOutButton}
                    onPress={handleSignOut}
                >
                    <Ionicons
                        name="log-out-outline"
                        size={18}
                        color="#EF4444"
                    />
                    <Text style={styles.signOutText}>Sign out</Text>
                </TouchableOpacity>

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
        paddingBottom: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    backButton: {
        width: 32,
        height: 32,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
    },
    userCard: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 12,
        marginBottom: 16,
        gap: 10,
    },
    userIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FEF2F2',
        alignItems: 'center',
        justifyContent: 'center',
    },
    userName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
    },
    userEmail: {
        fontSize: 12,
        color: '#6B7280',
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#6B7280',
        marginTop: 8,
        marginBottom: 4,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 10,
        marginBottom: 6,
        gap: 10,
    },
    itemIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#FEF2F2',
        alignItems: 'center',
        justifyContent: 'center',
    },
    itemTextWrapper: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
    },
    itemSubtitle: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
    signOutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
        gap: 6,
    },
    signOutText: {
        fontSize: 13,
        fontWeight: '500',
        color: '#EF4444',
    },
});
