import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CALLS = [
  {
    id: "1",
    name: "Rahim",
    image: "https://i.pravatar.cc/150?img=12",
    type: "incoming",
    time: "Today 10:30 AM",
  },
  {
    id: "2",
    name: "Karim",
    image: "https://i.pravatar.cc/150?img=22",
    type: "outgoing",
    time: "Yesterday 8:10 PM",
  },
  {
    id: "3",
    name: "Sadia",
    image: "https://i.pravatar.cc/150?img=32",
    type: "missed",
    time: "Yesterday 6:45 PM",
  },
  {
    id: "4",
    name: "Hasan",
    image: "https://i.pravatar.cc/150?img=45",
    type: "incoming",
    time: "Monday 2:20 PM",
  },
];

export default function Calls() {
  return (
    <View className="flex-1 bg-white">
      {/* SAFE AREA HEADER */}
      <SafeAreaView className="bg-pink-600">
        <View className="px-5 py-3">
          <Text className="text-white text-2xl font-bold">Calls</Text>
        </View>
      </SafeAreaView>

      {/* LIST */}
      <View className="flex-1 px-3 pt-3">
        <FlatList
          data={CALLS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View className="flex-row items-center bg-gray-50 p-3 mb-3 rounded-2xl">
              {/* AVATAR */}
              <Image
                source={{ uri: item.image }}
                className="w-14 h-14 rounded-full"
              />

              {/* INFO */}
              <View className="ml-3 flex-1">
                <Text className="text-black font-semibold text-base">
                  {item.name}
                </Text>

                <View className="flex-row items-center gap-1 mt-1">
                  <MaterialCommunityIcons
                    name={
                      item.type === "missed"
                        ? "phone-missed"
                        : item.type === "incoming"
                          ? "phone-incoming"
                          : "phone-outgoing"
                    }
                    size={16}
                    color={
                      item.type === "missed"
                        ? "red"
                        : item.type === "incoming"
                          ? "green"
                          : "gray"
                    }
                  />

                  <Text className="text-gray-500 text-sm">{item.time}</Text>
                </View>
              </View>

              {/* CALL BUTTON */}
              <MaterialCommunityIcons name="phone" size={24} color="#ec4899" />
            </View>
          )}
        />
      </View>
    </View>
  );
}
