// app/(app)/settings/profile.tsx
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/ui/button';
import { InputField } from '@/components/ui/InputField';
import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';

const BIO_MAX_LENGTH = 150;

export default function SettingsProfileScreen() {
    const { theme } = useThemeStore();
    const { user } = useAuthStore();
    const router = useRouter();

    const [displayName, setDisplayName] = useState(
        user?.name || 'Jane Voyager'
    );
    const [bio, setBio] = useState(
        'Traveler, coffee lover and sunset chaser.'
    );
    const [photoUri, setPhotoUri] = useState<string | null>(
        user?.avatarUrl ||
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80'
    );

    const handleGoBack = () => router.back();

    const handlePickImage = async () => {
        const { status } =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') return;

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.9,
        });

        if (!result.canceled && result.assets?.[0]?.uri) {
            setPhotoUri(result.assets[0].uri);
        }
    };

    const handleSave = () => {
        // TODO: atualizar perfil no backend / authStore
        router.back();
    };

    return (
        <LinearGradient colors={['#FFEFE4', '#FFFFFF']} style={{ flex: 1 }}>
            <SafeAreaView style={styles.safeArea}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* HEADER */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={handleGoBack}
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
                            Profile
                        </Text>

                        <View style={{ width: 32 }} />
                    </View>

                    <Text
                        style={[
                            styles.subtitle,
                            {
                                color:
                                    theme.colors.textSecondary || '#6B7280',
                            },
                        ]}
                    >
                        Update your personal information so friends can find
                        you.
                    </Text>

                    {/* AVATAR */}
                    <View style={styles.avatarSection}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={handlePickImage}
                        >
                            <View style={styles.avatarWrapper}>
                                <Image
                                    source={{ uri: photoUri || undefined }}
                                    style={styles.avatarImage}
                                />
                                <View
                                    style={[
                                        styles.avatarBadge,
                                        {
                                            backgroundColor:
                                                theme.colors.primary ||
                                                '#F9735B',
                                        },
                                    ]}
                                >
                                    <Ionicons
                                        name="camera-outline"
                                        size={16}
                                        color="#FFFFFF"
                                    />
                                </View>
                            </View>
                        </TouchableOpacity>

                        <Text
                            style={[
                                styles.avatarHint,
                                {
                                    color:
                                        theme.colors.textSecondary ||
                                        '#9CA3AF',
                                },
                            ]}
                        >
                            Tap to change photo
                        </Text>
                    </View>

                    {/* FORM */}
                    <View style={styles.form}>
                        <InputField
                            label="Display Name"
                            placeholder="Your name"
                            iconLeft="person-outline"
                            value={displayName}
                            onChangeText={setDisplayName}
                            autoCapitalize="words"
                            containerStyle={{ marginBottom: 20 }}
                        />

                        <Text
                            style={[
                                styles.label,
                                {
                                    color:
                                        theme.colors.textSecondary ||
                                        '#7E8A9A',
                                },
                            ]}
                        >
                            Bio / Motto
                        </Text>

                        <View
                            style={[
                                styles.bioContainer,
                                {
                                    backgroundColor:
                                        theme.colors.card ||
                                        'rgba(248,250,252,0.96)',
                                    borderColor:
                                        theme.colors.border ||
                                        'rgba(226,232,240,0.9)',
                                },
                            ]}
                        >
                            <TextInput
                                style={[
                                    styles.bioInput,
                                    {
                                        color:
                                            theme.colors.text || '#111827',
                                    },
                                ]}
                                multiline
                                maxLength={BIO_MAX_LENGTH}
                                value={bio}
                                onChangeText={setBio}
                                placeholder="Share a short bio or your favorite travel quote..."
                                placeholderTextColor={
                                    theme.colors.textSecondary || '#A0AEC0'
                                }
                            />
                            <Text
                                style={[
                                    styles.bioCounter,
                                    {
                                        color:
                                            theme.colors.textSecondary ||
                                            '#9CA3AF',
                                    },
                                ]}
                            >
                                {bio.length}/{BIO_MAX_LENGTH}
                            </Text>
                        </View>
                    </View>

                    {/* SAVE */}
                    <View style={styles.footer}>
                        <Button
                            title="Save changes"
                            iconName="checkmark"
                            onPress={handleSave}
                        />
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
        paddingTop: 16,
        paddingBottom: 24,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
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
    subtitle: {
        fontSize: 13,
        marginBottom: 16,
    },
    avatarSection: {
        alignItems: 'center',
        marginTop: 4,
        marginBottom: 20,
    },
    avatarWrapper: {
        width: 110,
        height: 110,
        borderRadius: 55,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        backgroundColor: '#E5E7EB',
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },
    avatarBadge: {
        position: 'absolute',
        bottom: 6,
        right: 6,
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    avatarHint: {
        marginTop: 8,
        fontSize: 12,
    },
    form: {
        gap: 12,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 6,
    },
    bioContainer: {
        borderRadius: 18,
        paddingHorizontal: 14,
        paddingTop: 10,
        paddingBottom: 6,
        borderWidth: 1,
        minHeight: 110,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
        elevation: 2,
    },
    bioInput: {
        fontSize: 15,
        minHeight: 70,
        textAlignVertical: 'top',
    },
    bioCounter: {
        fontSize: 11,
        textAlign: 'right',
        marginTop: 4,
    },
    footer: {
        marginTop: 24,
    },
});
