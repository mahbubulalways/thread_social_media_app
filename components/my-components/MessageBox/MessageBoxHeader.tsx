import { IUser } from "@/interface";
import { useGetSingleUserQuery } from "@/redux/features/user.features";
import { getContactNameByPhone } from "@/utils/contracts.service";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ThreeDotMenu from "../Reusable/ThreeDotMenu";

type TChatHeader = { idType: string; userId: string };

export default function MessageBoxHeader({ idType, userId }: TChatHeader) {
  const { data, isLoading } = useGetSingleUserQuery(userId);
  const user = (data?.data as IUser) || {};
  const contactName = getContactNameByPhone(user?.phoneNumber);
  const router = useRouter();
  return (
    <SafeAreaView className="bg-pink-600">
      {isLoading ? (
        <View>
          <Text>LOADING...</Text>
        </View>
      ) : (
        <View className="flex-row items-center justify-between px-4 py-3">
          <View className="flex-row items-center flex-1">
            <Ionicons
              name="arrow-back"
              size={24}
              color="white"
              onPress={() => router.back()}
              style={{ marginRight: 10 }}
            />

            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=65" }}
              className="w-10 h-10 rounded-full"
            />

            <View className="ml-3">
              <Text className="text-white font-semibold text-base">
                {contactName}
              </Text>
              <Text className="text-pink-100 text-xs">online</Text>
            </View>
          </View>

          <View className="flex-row items-center gap-5">
            <Ionicons name="call-outline" size={22} color="white" />
            <Ionicons name="videocam-outline" size={22} color="white" />
            <ThreeDotMenu
              options={[
                {
                  label: "View contact",
                  onPress: () => console.log("NewGroup"),
                },
                {
                  label: "Report",
                  onPress: () => console.log("Profile"),
                },
                {
                  label: "Block",
                  onPress: () => console.log("LinkDevice"),
                },
                {
                  label: "Mute notification",
                  onPress: () => console.log("Settings"),
                },
                {
                  label: "Media",
                  onPress: () => console.log("Settings"),
                },
                {
                  label: "Clear chat",
                  onPress: () => console.log("Settings"),
                },
              ]}
            />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
