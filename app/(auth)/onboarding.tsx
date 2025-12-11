// app/(auth)/onboarding.tsx
import Button from '@/components/ui/button';
import Logo from '@/components/ui/logo';
import { useThemeStore } from '@/stores/themeStore';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function Onboarding() {
    const { theme } = useThemeStore();
    const router = useRouter();

    return (
        <View style={styles.container}>
            <ImageBackground
                resizeMode="cover"
                style={styles.background}
                source={{
                    uri: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                }}
            >
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.75)']}
                    style={styles.gradient}
                >
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                        bounces={false}
                    >
                        {/* LOGO + TÍTULO + DESCRIÇÃO */}
                        <View style={styles.topContent}>
                            <Logo iconSize={48} width={72} height={72} />

                            <View style={styles.titleWrapper}>
                                <Text
                                    style={[
                                        styles.title,
                                        { color: theme.colors.background },
                                    ]}
                                >
                                    Your Journey,
                                </Text>
                                <Text
                                    style={[
                                        styles.title,
                                        { color: theme.colors.primary },
                                    ]}
                                >
                                    Your Map
                                </Text>
                            </View>

                            <View style={styles.descriptionWrapper}>
                                <Text
                                    style={[
                                        styles.descriptionMain,
                                        { color: theme.colors.background },
                                    ]}
                                >
                                    Track Locations
                                </Text>

                                <Text
                                    style={[
                                        styles.description,
                                        { color: theme.colors.background },
                                    ]}
                                >
                                    Explore the world with personalized travel
                                    plans.
                                </Text>
                                <Text
                                    style={[
                                        styles.description,
                                        { color: theme.colors.background },
                                    ]}
                                >
                                    Create memories and revisit every moment.
                                </Text>
                            </View>
                        </View>

                        {/* BOTÕES */}
                        <View style={styles.buttonsWrapper}>
                            <Button
                                title="Create account"
                                iconName="arrow-forward"
                                onPress={() => router.push('/(auth)/sign-up')}
                            />
                            <Button
                                transparent
                                title="Sign in"
                                onPress={() => router.push('/(auth)/sign-in')}
                            />
                        </View>
                    </ScrollView>
                </LinearGradient>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    background: { flex: 1, width: '100%', height: '100%' },
    gradient: { flex: 1 },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingBottom: 40,
        paddingTop: 80,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    topContent: {
        alignItems: 'center',
        gap: 32,
    },
    titleWrapper: {
        alignItems: 'center',
    },
    title: {
        fontSize: 54,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    descriptionWrapper: {
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 12,
    },
    descriptionMain: {
        fontSize: 36,
        fontWeight: '600',
        textAlign: 'center',
    },
    description: {
        fontSize: 18,
        textAlign: 'center',
        opacity: 0.9,
    },
    buttonsWrapper: {
        width: '100%',
        gap: 12,
        marginTop: 32,
    },
});
