import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { RNMediapipe } from '@thinksys/react-native-mediapipe';

export default function App() {
    const [feedback, setFeedback] = useState('අත් චලනය කරන්න...');
    const [frameCounter, setFrameCounter] = useState(0);

    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

    const MARGIN = 0.00;
    const VISIBILITY_THRESHOLD = 0.7;

    const handleLandmarks = (data) => {

        try {
            // Convert string → JS object if necessary
            const parsedData = typeof data === "string" ? JSON.parse(data) : data;

            if (parsedData && Array.isArray(parsedData.landmarks)) {
                console.log("Landmarks Array:", parsedData.landmarks);
            } else {
                console.log("No landmarks found or invalid data:", parsedData);
            }
        } catch (error) {
            console.error("JSON parse error:", error, data);
        }
        setFrameCounter(prev => prev + 1);

        const { landmarks } = data;
        if (!landmarks) {
            setFeedback('📡 landmarks නොමැත');
            return;
        }

        // Object නම් array එකක් කරලා ගන්න
        const points = Array.isArray(landmarks)
            ? landmarks
            : Object.values(landmarks);

        console.log('Points length:', points.length);

        if (points.length < 17) {
            setFeedback('📡 අඩු landmarks');
            return;
        }

        const leftWrist = points[15];
        const rightWrist = points[16];
        const leftShoulder = points[11];
        const rightShoulder = points[12];

        // අත් detect වෙනද බලන්න
        console.log('Left Wrist:', leftWrist, 'Right Wrist:', rightWrist);

        if (!leftWrist || !rightWrist) {
            setFeedback('📡 අත් detect නොවුණා');
            return;
        }

        const MARGIN = 0.00;
        const VISIBILITY_THRESHOLD = 0.7;

        if (
            leftWrist.visibility < VISIBILITY_THRESHOLD ||
            rightWrist.visibility < VISIBILITY_THRESHOLD ||
            leftShoulder.visibility < VISIBILITY_THRESHOLD ||
            rightShoulder.visibility < VISIBILITY_THRESHOLD
        ) {
            setFeedback('📡 පැහැදිලි නැහැ...');
            return;
        }

        const isLeftHandUp = leftWrist.y < (leftShoulder.y - MARGIN);
        const isRightHandUp = rightWrist.y < (rightShoulder.y - MARGIN);

        if (isLeftHandUp && isRightHandUp) setFeedback('✋ අත් ඉහලයි!');
        else setFeedback('✊ අත් චලනය කරන්න...');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🕺 Real-Time Full Body Dance Feedback</Text>

            <View style={styles.cameraWrapper}>
                <View style={{ transform: [{ scale: 0.7 }] }}>
                    <RNMediapipe
                        width={screenWidth}
                        height={screenHeight * 0.75}
                        face={false}
                        leftArm={true}
                        rightArm={true}
                        torso={true}
                        leftLeg={false}
                        rightLeg={false}
                        leftWrist={false}
                        rightWrist={false}
                        leftAnkle={false}
                        rightAnkle={false}
                        onLandmark={handleLandmarks}
                    />
                </View>
            </View>

            <View style={styles.feedbackContainer}>
                <Text style={styles.feedbackText}>{feedback}</Text>
                {/* රාමු කවුන්ටරය UI හි පෙන්වනු ලැබේ */}
                <Text style={styles.counterText}>Frame: {frameCounter}</Text>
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
        alignItems: 'center', // මධ්‍යයේ තැබීමට
    },
    feedbackText: {
        color: '#00e676',
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
    },
    counterText: {
        color: '#aaaaaa', // අළු පැහැය, debugging සඳහා
        fontSize: 12,
        marginTop: 5,
    },
});
