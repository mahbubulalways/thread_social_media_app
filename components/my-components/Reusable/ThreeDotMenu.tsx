import { useAuth } from "@/store/auth";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  Dimensions,
  Modal,
  Pressable,
  Text,
  View,
} from "react-native";

type Option = {
  label: string;
  onPress: () => void;
  danger?: boolean;
};

interface Props {
  options: Option[];
}

const { width } = Dimensions.get("window");

export default function ThreeDotMenu({ options }: Props) {
  const [open, setOpen] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const router = useRouter();
  const toggleMenu = () => {
    if (open) {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 120,
        useNativeDriver: true,
      }).start(() => setOpen(false));
    } else {
      setOpen(true);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePress = (action: () => void) => {
    toggleMenu();
    action();
  };
  const { logout } = useAuth();
  const handleLogout = () => {
    logout();
    // router.reload();
  };
  return (
    <View>
      {/* BUTTON */}
      <Pressable onPress={toggleMenu}>
        <MaterialCommunityIcons name="dots-vertical" size={24} color="white" />
      </Pressable>

      <Modal transparent visible={open} animationType="none">
        <Pressable onPress={toggleMenu} className="flex-1 bg-transparent" />

        <Animated.View
          style={{
            opacity: fadeAnim,
            position: "absolute",
            top: 50,
            right: 5,
            width: 200,
            backgroundColor: "white",
            borderRadius: 5,

            // 🔥 FIX Z-INDEX ISSUE
            zIndex: 9999,
            elevation: 20,
          }}
        >
          {options.map((item, index) => (
            <Pressable
              key={index}
              onPress={() => handlePress(item.onPress)}
              className="px-4 py-2.5"
            >
              <Text
                className={`text-lg ${item.danger ? "text-red-500" : "text-black"}`}
              >
                {item.label}
              </Text>
            </Pressable>
          ))}

          <Pressable onPress={handleLogout} className="px-4 py-2.5">
            <Text className={`text-lg `}>Logout</Text>
          </Pressable>
        </Animated.View>
      </Modal>
    </View>
  );
}
