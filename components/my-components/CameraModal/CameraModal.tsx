import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import { Image, Modal, Pressable, Text, View } from "react-native";

interface Props {
  visible: boolean;
  onClose: () => void;
  onSend: (image: string) => void;
}

export default function CameraModal({ visible, onClose, onSend }: Props) {
  const [captured, setCaptured] = useState<string | null>(null);
  const [opened, setOpened] = useState(false);

  // 📌 CAMERA PERMISSION
  const requestPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      alert("Camera permission is required!");
      return false;
    }
    return true;
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const openCamera = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      quality: 1,
      allowsEditing: false,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });

    if (!result.canceled) {
      setCaptured(result.assets[0].uri);
    }
  };

  const handleSend = () => {
    if (!captured) return;
    onSend(captured);
    setCaptured(null);
    onClose();
  };

  const handleClose = () => {
    setCaptured(null);
    onClose();
  };

  useEffect(() => {
    if (visible && !opened) {
      setOpened(true);
      setTimeout(() => {
        openCamera();
      }, 300);
    }

    if (!visible) {
      setOpened(false);
      setCaptured(null);
    }
  }, [openCamera, opened, visible]);

  return (
    <Modal visible={visible} animationType="slide">
      <View className="flex-1 bg-pink-600">
        {/* HEADER */}
        <View className="flex-row justify-between items-center p-4">
          <Pressable onPress={handleClose}>
            <Ionicons name="close" size={28} color="white" />
          </Pressable>

          <Text className="text-white text-lg font-semibold">Camera</Text>

          <View style={{ width: 28 }} />
        </View>

        {/* PREVIEW */}
        <View className="flex-1 bg-black items-center justify-center">
          {captured ? (
            <Image
              source={{ uri: captured }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <Text className="text-white">Opening camera...</Text>
          )}
        </View>

        {/* ACTIONS */}
        {captured ? (
          <View className="flex-row justify-between items-center px-6 py-6 bg-pink-600">
            {/* RETAKE */}
            <Pressable onPress={openCamera}>
              <Ionicons name="refresh" size={25} color="#fff" />
            </Pressable>

            {/* SEND */}
            <Pressable onPress={handleSend}>
              <Ionicons name="send" size={25} color="#fff" />
            </Pressable>
          </View>
        ) : (
          ""
        )}
      </View>
    </Modal>
  );
}
