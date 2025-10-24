import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { useRef } from 'react';

function CameraScreen() {
  const camera = useRef(null);
  const device = useCameraDevice('back');

  const takePhoto = async () => {
    try {
      if (camera.current) {
        const photo = await camera.current.takePhoto({
          flash: 'off',
          qualityPrioritization: 'balanced',
        });
        
        console.log('Photo path:', photo.path);
        // photo.path contains the file path to the captured image
        // You can now use this path to display or upload the image
      }
    } catch (error) {
      console.error('Failed to take photo:', error);
    }
  };

  if (device == null) return <Text>Loading camera...</Text>;

  return (
    <View style={{ flex: 1 }}>
      <Camera
        ref={camera}
        style={{ flex: 1 }}
        device={device}
        isActive={true}
        photo={true}
      />
      <Button title="Take Photo" onPress={takePhoto} />
    </View>
  );
}