import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { Mic, Square, Play, RotateCcw, Save } from 'lucide-react-native';
import { APP_COLORS } from '@/constants/app-constants';
import { Button } from '@/components/ui/Button';

interface VoiceRecorderProps {
    onSave?: (uri: string) => void;
    targetName: string;
}

export function VoiceRecorder({ onSave, targetName }: VoiceRecorderProps) {
    const [recording, setRecording] = useState<Audio.Recording | null>(null);
    const [recordedUri, setRecordedUri] = useState<string | null>(null);
    const [isRecording, setIsRecording] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [sound, setSound] = useState<Audio.Sound | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        return () => {
            if (sound) {
                sound.unloadAsync();
            }
        };
    }, [sound]);

    async function startRecording() {
        try {
            setIsLoading(true);
            const permission = await Audio.requestPermissionsAsync();

            if (permission.status === 'granted') {
                await Audio.setAudioModeAsync({
                    allowsRecordingIOS: true,
                    playsInSilentModeIOS: true,
                });

                const { recording } = await Audio.Recording.createAsync(
                    Audio.RecordingOptionsPresets.HIGH_QUALITY
                );
                setRecording(recording);
                setIsRecording(true);
            } else {
                Alert.alert('Permission Denied', 'Please grant microphone access to record your voice.');
            }
        } catch (err) {
            console.error('Failed to start recording', err);
        } finally {
            setIsLoading(false);
        }
    }

    async function stopRecording() {
        setIsLoading(true);
        setRecording(null);
        setIsRecording(false);
        try {
            await recording?.stopAndUnloadAsync();
            const uri = recording?.getURI();
            setRecordedUri(uri || null);
        } catch (error) {
            console.error('Failed to stop recording', error);
        } finally {
            setIsLoading(false);
        }
    }

    async function playRecording() {
        if (recordedUri) {
            setIsPlaying(true);
            try {
                const { sound } = await Audio.Sound.createAsync(
                    { uri: recordedUri },
                    { shouldPlay: true },
                    (status) => {
                        if (status.isLoaded && status.didJustFinish) {
                            setIsPlaying(false);
                        }
                    }
                );
                setSound(sound);
            } catch (error) {
                console.error('Failed to play recording', error);
                setIsPlaying(false);
            }
        }
    }

    const resetRecording = () => {
        setRecordedUri(null);
        if (sound) {
            sound.unloadAsync();
            setSound(null);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Practice saying "{targetName}"</Text>

            <View style={styles.recorderContainer}>
                {!recordedUri ? (
                    <TouchableOpacity
                        onPress={isRecording ? stopRecording : startRecording}
                        style={[
                            styles.recordButton,
                            isRecording && styles.recordingActive
                        ]}
                    >
                        {isRecording ? (
                            <Square size={32} color="#FFFFFF" fill="#FFFFFF" />
                        ) : (
                            <Mic size={40} color="#FFFFFF" />
                        )}
                    </TouchableOpacity>
                ) : (
                    <View style={styles.actionsRow}>
                        <TouchableOpacity style={styles.circleAction} onPress={resetRecording}>
                            <RotateCcw size={24} color={APP_COLORS.text.secondary} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.playButton} onPress={playRecording} disabled={isPlaying}>
                            {isPlaying ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Play size={32} color="#FFFFFF" fill="#FFFFFF" />
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.circleAction, { backgroundColor: APP_COLORS.primary.green + '20' }]}
                            onPress={() => onSave && onSave(recordedUri)}
                        >
                            <Save size={24} color={APP_COLORS.primary.green} />
                        </TouchableOpacity>
                    </View>
                )}

                <Text style={styles.statusText}>
                    {isRecording ? 'Listening...' : recordedUri ? 'Listen to yourself!' : 'Tap the mic to start'}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 24,
        backgroundColor: '#FFFFFF',
        borderRadius: 32,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
        color: APP_COLORS.text.primary,
        marginBottom: 24,
        textAlign: 'center',
    },
    recorderContainer: {
        alignItems: 'center',
        width: '100%',
    },
    recordButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: APP_COLORS.primary.purple,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    recordingActive: {
        backgroundColor: '#EF4444',
        transform: [{ scale: 1.1 }],
    },
    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 16,
    },
    playButton: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: APP_COLORS.primary.blue,
        alignItems: 'center',
        justifyContent: 'center',
    },
    circleAction: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    statusText: {
        fontSize: 16,
        fontWeight: '600',
        color: APP_COLORS.text.secondary,
    },
});
