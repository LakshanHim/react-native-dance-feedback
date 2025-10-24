import React, { useRef, useState } from 'react';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { StyleSheet, View, TouchableOpacity, Text, Platform } from 'react-native';
import RNFS from 'react-native-fs';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';

export default function App() {
  const device = useCameraDevice('back');
  const cameraRef = useRef(null);
  const [isRecording, setIsRecording] = useState(false);

  const startRecording = async () => {
    if (!cameraRef.current || isRecording) return;

    setIsRecording(true);
    try {
      await cameraRef.current.startRecording({
        flash: 'off',
        onRecordingFinished: async (video) => {
          console.log('Video temp path:', video.path);

          try {
            if (Platform.OS === 'android') {
              await CameraRoll.save(video.path, { type: 'video' });
            } else if (Platform.OS === 'ios') {
              await CameraRoll.save(video.path, { type: 'video' });
            }
            console.log('Video saved to gallery!');
          } catch (err) {
            console.error('Error saving video:', err);
          }

          setIsRecording(false);
        },
        onRecordingError: (error) => {
          console.error('Recording error:', error);
          setIsRecording(false);
        },
      });
    } catch (error) {
      console.error('Error starting recording:', error);
      setIsRecording(false);
    }
  };

  const stopRecording = async () => {
    if (!cameraRef.current || !isRecording) return;

    try {
      await cameraRef.current.stopRecording();
    } catch (error) {
      console.error('Error stopping recording:', error);
    }
  };

  if (!device) return <Text>No camera found</Text>;

  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        video={true}
      />
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.button, isRecording && styles.recording]}
          onPress={isRecording ? stopRecording : startRecording}
        >
          <Text style={styles.text}>{isRecording ? '⏹️' : '🎥'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  controls: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 50,
  },
  recording: {
    backgroundColor: 'red',
  },
  text: {
    fontSize: 24,
  },
});
