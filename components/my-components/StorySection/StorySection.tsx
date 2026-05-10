import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

interface Story {
  id: number;
  name: string;
  image: string;
  seen?: boolean;
}

const stories: Story[] = [
  {
    id: 1,
    name: "Rahim",
    image: "https://i.pravatar.cc/150?img=12",
    seen: false,
  },
  {
    id: 2,
    name: "Karim",
    image: "https://i.pravatar.cc/150?img=32",
    seen: true,
  },
  {
    id: 3,
    name: "Sumi",
    image: "https://i.pravatar.cc/150?img=45",
    seen: false,
  },
  {
    id: 4,
    name: "Sumi",
    image: "https://i.pravatar.cc/150?img=48",
    seen: false,
  },
  {
    id: 5,
    name: "Sumi",
    image: "https://i.pravatar.cc/150?img=65",
    seen: false,
  },
];

export default function StorySection() {
  return (
    <View className="bg-white py-2 border-b border-gray-200">
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {/* MY STATUS */}
        <View className="items-center mx-3">
          <Pressable className="relative">
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=65" }}
              className="w-16 h-16 rounded-full border-2 border-gray-300"
            />

            {/* PLUS BUTTON */}
            <View className="absolute bottom-0 right-0 bg-pink-600 w-6 h-6 rounded-full items-center justify-center">
              <Ionicons name="add" size={16} color="white" />
            </View>
          </Pressable>

          <Text className="text-xs mt-1 text-black">My Status</Text>
        </View>

        {/* OTHER STORIES */}
        {stories.map((item) => (
          <View key={item.id} className="items-center mx-3">
            <View
              className={`p-[2px] rounded-full ${
                item.seen ? "bg-gray-300" : "bg-pink-500"
              }`}
            >
              <Image
                source={{ uri: item.image }}
                className="w-16 h-16 rounded-full"
              />
            </View>

            <Text className="text-xs mt-1 text-black">{item.name}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
