import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

interface Story {
  id: string;
  name: string;
  image: string;
  audio?: string;
}

const stories: Story[] = [
  {
    id: "1",
    name: "Your Story",
    image: "https://i.pravatar.cc/150?img=12",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "2",
    name: "Rahim",
    image: "https://i.pravatar.cc/150?img=22",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
];

export default function StorySection() {
  const [selected, setSelected] = useState<Story | null>(null);

  const progress = useRef(new Animated.Value(0)).current;
  const soundRef = useRef<Audio.Sound | null>(null);

  const STORY_DURATION = 30000;

  /* ---------------- REACTIONS ---------------- */
  const [bubbles, setBubbles] = useState<
    { id: number; type: string; anim: Animated.Value; x: number }[]
  >([]);

  const reactions = [
    { id: "like", icon: "👍" },
    { id: "love", icon: "❤️" },
    { id: "care", icon: "🫶" },
  ];

  const triggerReaction = (type: string) => {
    const anim = new Animated.Value(0);
    const id = Date.now();

    const randomX = Math.random() * (width - 100) + 30;

    setBubbles((prev) => [...prev, { id, type, anim, x: randomX }]);

    Animated.timing(anim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start(() => {
      setBubbles((prev) => prev.filter((b) => b.id !== id));
    });
  };

  /* ---------------- AUDIO ---------------- */
  const playMusic = async (url?: string) => {
    if (!url) return;

    const { sound } = await Audio.Sound.createAsync(
      { uri: url },
      { shouldPlay: true },
    );

    soundRef.current = sound;
  };

  const stopMusic = async () => {
    if (soundRef.current) {
      await soundRef.current.stopAsync();
      await soundRef.current.unloadAsync();
      soundRef.current = null;
    }
  };

  /* ---------------- STORY ---------------- */
  const startStory = () => {
    progress.setValue(0);

    Animated.timing(progress, {
      toValue: 1,
      duration: STORY_DURATION,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) closeStory();
    });

    playMusic(selected?.audio);
  };

  useEffect(() => {
    if (selected) startStory();

    return () => {
      stopMusic();
      progress.stopAnimation();
    };
  }, [selected]);

  const closeStory = () => {
    stopMusic();
    progress.stopAnimation();
    setSelected(null);
    setBubbles([]);
  };

  return (
    <View className="flex-1 bg-white">
      {/* HEADER */}
      <SafeAreaView className="bg-pink-600">
        <View className="px-4 py-3 flex-row justify-between items-center">
          <Text className="text-white text-2xl font-bold">Stories</Text>
          <MaterialCommunityIcons name="plus" size={26} color="white" />
        </View>
      </SafeAreaView>

      {/* STORY GRID */}
      <FlatList
        data={stories}
        numColumns={2}
        keyExtractor={(i) => i.id}
        columnWrapperStyle={{
          justifyContent: "space-between",
          paddingHorizontal: 12,
          marginTop: 12,
        }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => setSelected(item)}
            className="flex-1 mx-1 mb-3"
          >
            <View className="h-[220] rounded-2xl overflow-hidden border-2 border-pink-500">
              <Image source={{ uri: item.image }} className="w-full h-full" />
              <View className="absolute inset-0 bg-black/25" />
            </View>

            <Text className="text-xs mt-1 text-center text-gray-700">
              {item.name}
            </Text>
          </Pressable>
        )}
      />

      {/* STORY MODAL */}
      <Modal visible={!!selected} animationType="fade">
        <View className="flex-1 bg-black">
          {/* STORY IMAGE */}
          <Image
            source={{ uri: selected?.image }}
            style={{
              width,
              height: "100%",
              position: "absolute",
            }}
            resizeMode="cover"
          />

          <View className="absolute inset-0 bg-black/30" />

          {/* TOP BAR */}
          <SafeAreaView className="px-3 pt-2">
            <View className="h-1 bg-white/20 rounded-full overflow-hidden mt-2">
              <Animated.View
                style={{
                  height: "100%",
                  backgroundColor: "#ec4899",
                  width: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0%", "100%"],
                  }),
                }}
              />
            </View>

            <View className="flex-row justify-between mt-3">
              <Text className="text-white text-lg font-semibold">
                {selected?.name}
              </Text>

              <Pressable onPress={closeStory}>
                <Ionicons name="close" size={28} color="white" />
              </Pressable>
            </View>
          </SafeAreaView>

          {/* ❤️ FLOATING BUBBLES */}
          {bubbles.map((b) => {
            const translateY = b.anim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -420],
            });

            const opacity = b.anim.interpolate({
              inputRange: [0, 0.2, 1],
              outputRange: [1, 1, 0],
            });

            const scale = b.anim.interpolate({
              inputRange: [0, 0.3, 1],
              outputRange: [0.5, 1.4, 0.8],
            });

            return (
              <Animated.View
                key={b.id}
                style={{
                  position: "absolute",
                  bottom: 180,
                  left: b.x,
                  transform: [{ translateY }, { scale }],
                  opacity,
                }}
              >
                <Text className="text-5xl">
                  {reactions.find((r) => r.id === b.type)?.icon}
                </Text>
              </Animated.View>
            );
          })}

          {/* REACTION BAR */}
          <View className="absolute bottom-10 w-full items-center">
            <View className="flex-row gap-6 bg-black/40 px-6 py-3 rounded-full">
              {reactions.map((r) => (
                <Pressable key={r.id} onPress={() => triggerReaction(r.id)}>
                  <Text className="text-2xl">{r.icon}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
