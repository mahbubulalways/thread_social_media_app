import { getSocket } from "@/lib/socket";
import { useAuth } from "@/store/auth";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useRef, useState } from "react";
import {
  Animated,
  Image,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import CameraModal from "../CameraModal/CameraModal";

type TChatInput = {
  id: string;
};
export default function MessageInputSection({ id }: TChatInput) {
  const [text, setText] = useState("");
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [images, setImages] = useState<string[]>([]);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const [recording, setRecording] = useState(false);
  const [time, setTime] = useState(0);
  const [cameraOpen, setCameraOpen] = useState(false);
  const { user } = useAuth();
  const socket = getSocket();
  const intervalRef = useRef<any>(null);

  const sendMessageToBackendThrowSocket = () => {
    if (!text.trim()) return;
    const payload = {
      text: text,
      receiverId: id,
      senderId: user?._id,
    };
    socket?.emit("message", payload);

    // Haptic feedback and animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    setText("");
  };

  const startRecording = () => {
    setRecording(true);
    setTime(0);

    intervalRef.current = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.25,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  };

  const stopRecording = () => {
    setRecording(false);
    clearInterval(intervalRef.current);
    pulseAnim.stopAnimation();

    // এখানে তুমি voice upload logic add করতে পারো
  };

  // 📸 PICK IMAGES (MAX 3)
  const pickImages = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      selectionLimit: 3,
      quality: 1,
    });

    if (!result.canceled) {
      const selected = result.assets.map((a) => a.uri);

      setImages((prev) => {
        const merged = [...prev, ...selected];
        return merged.slice(0, 3); // MAX 3
      });
    }
  };

  const removeImage = (uri: string) => {
    setImages((prev) => prev.filter((img) => img !== uri));
  };

  return (
    <>
      <View
        className="bg-white border-t border-gray-200 px-3 py-3 "
        style={{
          paddingBottom: Platform.OS === "ios" ? 0 : 8,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 5,
        }}
      >
        {/* VOICE SHOW */}
        {recording ? (
          <View className="absolute -top-10 right-5 bg-red-500 px-3 py-2 rounded-full flex-row items-center">
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <Ionicons name="mic" size={18} color="white" />
            </Animated.View>
            <Text className="text-white text-sm ml-2">
              {time}s recording...
            </Text>
          </View>
        ) : (
          ""
        )}

        {/* IMAGE SHOW */}
        {images?.length ? (
          <View className="flex-row mb-2 gap-2">
            {images?.map((img, index) => (
              <View key={index} className="relative">
                <Image source={{ uri: img }} className="w-16 h-16 rounded-lg" />

                <Pressable
                  onPress={() => removeImage(img)}
                  className="absolute -top-2 -right-2 bg-red-500 rounded-full w-5 h-5 items-center justify-center"
                >
                  <Text className="text-white text-xs">×</Text>
                </Pressable>
              </View>
            ))}
          </View>
        ) : (
          ""
        )}

        <View className="flex-row items-center gap-2 pb-3">
          {/* Attachment button */}
          <Pressable
            className="p-2 rounded-full active:bg-gray-100"
            onPress={pickImages}
          >
            <Ionicons name="add-circle-outline" size={28} color="#EC4899" />
          </Pressable>

          {/* Input field */}
          <View className="flex-1 bg-gray-100 rounded-2xl px-4">
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Type message..."
              className="text-base text-black"
              multiline
              cursorColor={"black"}
              maxLength={500}
              editable={true}
              style={{
                fontSize: 15,
                color: "#000",
                maxHeight: 60,
                textAlignVertical: "top",
              }}
            />
          </View>
          {text.trim() || images.length ? (
            <Animated.View
              style={{ transform: [{ scale: scaleAnim }] }}
              className={`${images.length ? "flex flex-row justify-end" : ""}`}
            >
              <Pressable
                onPress={sendMessageToBackendThrowSocket}
                className="bg-pink-600 w-11 h-11 rounded-full items-center justify-center"
              >
                <Ionicons name="send" size={18} color="white" />
              </Pressable>
            </Animated.View>
          ) : (
            <>
              <Pressable
                onPress={() => setCameraOpen(true)}
                className="p-2 rounded-full active:bg-gray-100"
              >
                <Ionicons name="camera-outline" size={28} color="#6B7280" />
              </Pressable>

              <Pressable
                onPressIn={startRecording}
                onPressOut={stopRecording}
                className="p-2 rounded-full active:bg-gray-100"
              >
                <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                  <Ionicons
                    name={recording ? "mic" : "mic-outline"}
                    size={24}
                    color={recording ? "#EF4444" : "#6B7280"}
                  />
                </Animated.View>
              </Pressable>
            </>
          )}
        </View>
      </View>
      <CameraModal
        visible={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onSend={sendMessageToBackendThrowSocket}
      />
    </>
  );
}
