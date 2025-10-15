import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { RNMediapipe } from '@thinksys/react-native-mediapipe';

export default function App() {
    const [feedback, setFeedback] = useState('Waiting for movement...');

    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

    console.log("Run")

    const handleLandmarks = (data) => {
        if (!data || !data.landmarks || data.landmarks.length === 0) return;

        const landmarks = data.landmarks;
        console.log('🟢 Body Landmarks:', landmarks);

        const LEFT_WRIST = 15;
        const RIGHT_WRIST = 16;
        const NOSE = 0;

        const leftWristY = landmarks[LEFT_WRIST]?.y;
        const rightWristY = landmarks[RIGHT_WRIST]?.y;
        const noseY = landmarks[NOSE]?.y;

        if (leftWrist.y < nose.y && rightWrist.y < nose.y) {
            feedback = "👏 Both Hands Up";
        } else if (leftWrist.y > nose.y && rightWrist.y > nose.y) {
            feedback = "👇 Hands Down";
        } else {
            feedback = "✋ Adjust your hands";
        }

    };

    const getFeedback = (landmarks) => {
        const nose = landmarks[0];
        const leftWrist = landmarks[15];
        const rightWrist = landmarks[16];
        const leftShoulder = landmarks[11];
        const rightShoulder = landmarks[12];
        const leftHip = landmarks[23];
        const rightHip = landmarks[24];

        let feedback = "";

        if (leftWrist.y < nose.y && rightWrist.y < nose.y) {
            feedback = "👏 Both Hands Up!";
        } else if (leftWrist.y > nose.y && rightWrist.y > nose.y) {
            feedback = "👇 Hands Down";
        } else {
            feedback = "✋ Adjust your hands";
        }

        const torsoY = (leftShoulder.y + rightShoulder.y) / 2;
        const hipY = (leftHip.y + rightHip.y) / 2;
        if (torsoY > hipY) feedback += " ⚠️ Torso Bent Forward";

        return feedback;
    };


    return (
        <View style={styles.container}>
            <Text style={styles.title}>🕺 Real-Time Full Body Dance Feedback</Text>

            <View style={styles.cameraWrapper}>
                <View style={{ transform: [{ scale: 0.7 }] }}>
                    <RNMediapipe
                        width={screenWidth}
                        height={screenHeight * 0.75}
                        leftArm
                        rightArm
                        torso
                        leftLeg
                        rightLeg
                        leftWrist
                        rightWrist
                        onLandmark={(data) => {
                            console.log('Body Landmark Data:', data);
                        }}
                    />
                </View>
            </View>


            <View style={styles.feedbackContainer}>
                <Text style={styles.feedbackText}>{feedback}</Text>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: '#fff',
        fontSize: 22,
        fontWeight: 'bold',
        marginVertical: 15,
    },
    cameraWrapper: {
        width: '100%',
        height: '75%',

        backgroundColor: '#000',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    feedbackContainer: {
        marginTop: 15,
        backgroundColor: '#1E1E1E',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 12,
    },
    feedbackText: {
        color: '#00e676',
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
    },
});
