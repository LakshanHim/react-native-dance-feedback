import React, { useState, useEffect } from 'react';
import { View, Text, Dimensions, PermissionsAndroid, Platform, Alert } from 'react-native';
import { RNMediapipe } from '@thinksys/react-native-mediapipe';

export default function App() {
  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
  const [hasPermission, setHasPermission] = useState(false);

  const data = {
    "landmarks": [
      { "x": 0.7040185, "y": 0.051315434, "z": -0.8410732, "visibility": 0.9944793, "presence": 0.98137695 }
    ]
  };

  console.log(data)

  useEffect(() => {
    const requestPermission = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
        setHasPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
        if (granted !== PermissionsAndroid.RESULTS.GRANTED)
          Alert.alert('Camera permission required');
      } else {
        setHasPermission(true);
      }
    };
    requestPermission();
  }, []);

  const handleLandmarks = (data) => {
    if (!data?.landmarks) return;
    console.warn('Landmarks detected:', data.landmarks.length);
    data.landmarks.forEach((lm, i) => {
      console.log(`Landmark ${i}: x=${lm.x}, y=${lm.y}, z=${lm.z}`);
    });
  };

  if (!hasPermission) return <View><Text>Requesting camera permission...</Text></View>;

  return (
    <View style={{ flex: 1, backgroundColor: '#222', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', marginBottom: 10 }}>Pose Detection Active</Text>
      <RNMediapipe
        width={screenWidth}
        height={screenHeight * 0.75}
        isActive={true}
        model="pose"
        onLandmark={(data) => {
          console.log(data);
        }}
      />
    </View>
  );
}
