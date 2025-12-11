// app/(auth)/sign-in.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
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

import Button from '@/components/ui/button';
import { InputField } from '@/components/ui/InputField';
import Logo from '@/components/ui/logo';
import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';

export default function SignInScreen() {
    const { theme } = useThemeStore();
    const { signIn } = useAuthStore();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignIn = async () => {
        // TODO: tratar erros
        await signIn(email, password);
        // Root _layout redireciona para /(app)/home
    };

    const handleForgotPassword = () => {
        router.push('/(auth)/reset-password');
    };

    const goToSignUp = () => {
        router.push('/(auth)/sign-up');
    };

    return (
        <LinearGradient colors={['#FFEFE4', '#FFFFFF']} style={{ flex: 1 }}>
            <SafeAreaView style={styles.safeArea}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* CABEÇALHO - LOGO E TÍTULO */}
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
                                {
                                    color:
                                        theme.colors.textSecondary ||
                                        '#6B7280',
                                },
                            ]}
                        >
                            Begin your journey here.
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
                            containerStyle={{ marginBottom: 16 }}
                        />

                        <InputField
                            label="Password"
                            placeholder="••••••••"
                            iconLeft="lock-closed-outline"
                            isPassword
                            value={password}
                            onChangeText={setPassword}
                            autoCapitalize="none"
                        />

                        <TouchableOpacity
                            onPress={handleForgotPassword}
                            style={styles.forgotPasswordButton}
                            activeOpacity={0.7}
                        >
                            <Text
                                style={[
                                    styles.forgotPasswordText,
                                    {
                                        color:
                                            theme.colors.primary || '#F9735B',
                                    },
                                ]}
                            >
                                Forgot Password?
                            </Text>
                        </TouchableOpacity>

                        {/* BOTÃO SIGN IN */}
                        <View style={styles.signInButtonWrapper}>
                            <Button title="Sign In" onPress={handleSignIn} />
                        </View>

                        {/* NÃO TEM CONTA? */}
                        <View style={styles.footerRow}>
                            <Text
                                style={[
                                    styles.footerText,
                                    {
                                        color:
                                            theme.colors.textSecondary ||
                                            '#6B7280',
                                    },
                                ]}
                            >
                                Don&apos;t have an account?{' '}
                            </Text>
                            <TouchableOpacity onPress={goToSignUp}>
                                <Text
                                    style={[
                                        styles.footerLink,
                                        {
                                            color:
                                                theme.colors.primary ||
                                                '#F9735B',
                                        },
                                    ]}
                                >
                                    Sign Up
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* DIVISOR "OR CONTINUE WITH" */}
                    <View style={styles.dividerWrapper}>
                        <View style={styles.dividerLine} />
                        <Text
                            style={[
                                styles.dividerText,
                                {
                                    color:
                                        theme.colors.textSecondary ||
                                        '#9CA3AF',
                                },
                            ]}
                        >
                            Or continue with
                        </Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* SOCIAL LOGIN */}
                    <View style={styles.socialRow}>
                        <TouchableOpacity style={styles.socialButton}>
                            <Ionicons
                                name="logo-google"
                                size={20}
                                color="#DB4437"
                            />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.socialButton}>
                            <Ionicons
                                name="logo-apple"
                                size={22}
                                color="#111827"
                            />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.socialButton}>
                            <Ionicons
                                name="logo-facebook"
                                size={20}
                                color="#1877F2"
                            />
                        </TouchableOpacity>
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
        justifyContent: 'space-between',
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
    },

    form: {
        marginTop: 8,
    },
    forgotPasswordButton: {
        alignSelf: 'flex-end',
        marginTop: 8,
    },
    forgotPasswordText: {
        fontSize: 13,
        fontWeight: '500',
    },
    signInButtonWrapper: {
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

    dividerWrapper: {
        marginTop: 32,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E5E7EB',
    },
    dividerText: {
        fontSize: 13,
        fontWeight: '500',
    },

    socialRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    socialButton: {
        flex: 1,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#F9FAFB',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
});
