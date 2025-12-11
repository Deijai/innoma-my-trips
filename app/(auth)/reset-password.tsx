// app/(auth)/reset-password.tsx
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/ui/button';
import { InputField } from '@/components/ui/InputField';
import Logo from '@/components/ui/logo';
import { useThemeStore } from '@/stores/themeStore';
// import { useRouter } from 'expo-router';

export default function ResetPasswordScreen() {
    const { theme } = useThemeStore();
    // const router = useRouter();

    const [email, setEmail] = useState('');

    const handleSendReset = () => {
        // TODO: lógica de envio de link de reset
        console.log({ email });
    };

    const goToSignIn = () => {
        // router.push('/sign-in');
    };

    return (
        <LinearGradient
            colors={['#FFEFE4', '#FFFFFF']}
            style={{ flex: 1 }}
        >
            <SafeAreaView style={styles.safeArea}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* CABEÇALHO */}
                    <View style={styles.header}>
                        <View
                            style={[
                                styles.logoWrapper,
                                {
                                    backgroundColor:
                                        (theme.colors.primary || '#F9735B') +
                                        '20',
                                },
                            ]}
                        >
                            <Logo iconSize={28} width={40} height={40} />
                        </View>

                        <Text
                            style={[
                                styles.appName,
                                { color: theme.colors.text || '#111827' },
                            ]}
                        >
                            Odyssea
                        </Text>

                        <Text
                            style={[
                                styles.subtitle,
                                { color: theme.colors.textSecondary || '#6B7280' },
                            ]}
                        >
                            Reset your password.
                        </Text>
                    </View>

                    {/* FORMULÁRIO */}
                    <View style={styles.form}>
                        <InputField
                            label="Email Address"
                            placeholder="hello@example.com"
                            iconLeft="mail-outline"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                            autoCorrect={false}
                        />

                        <View style={styles.primaryButtonWrapper}>
                            <Button
                                title="Send reset link"
                                onPress={handleSendReset}
                            />
                        </View>

                        <View style={styles.footerRow}>
                            <Text
                                style={[
                                    styles.footerText,
                                    { color: theme.colors.textSecondary || '#6B7280' },
                                ]}
                            >
                                Remember your password?{' '}
                            </Text>
                            <TouchableOpacity onPress={goToSignIn}>
                                <Text
                                    style={[
                                        styles.footerLink,
                                        { color: theme.colors.primary || '#F9735B' },
                                    ]}
                                >
                                    Sign In
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 32,
        paddingBottom: 32,
        justifyContent: 'flex-start',
    },

    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logoWrapper: {
        width: 64,
        height: 64,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    appName: {
        fontSize: 26,
        fontWeight: '700',
    },
    subtitle: {
        marginTop: 4,
        fontSize: 14,
        textAlign: 'center',
        paddingHorizontal: 16,
    },

    form: {
        marginTop: 8,
    },
    primaryButtonWrapper: {
        marginTop: 24,
    },
    footerRow: {
        marginTop: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 13,
    },
    footerLink: {
        fontSize: 13,
        fontWeight: '600',
    },
});
