import ThreeDotMenu from "@/components/my-components/Reusable/ThreeDotMenu";
import StorySection from "@/components/my-components/StorySection/StorySection";
import { useLoadChattingPeopleQuery } from "@/redux/features/conversation.feature";
import {
  TChatListResponse,
  useFormatChatListData,
} from "@/utils/formatChatListData";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import moment from "moment";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { data, isLoading, refetch } = useLoadChattingPeopleQuery(undefined);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const DATA = useFormatChatListData((data?.data as TChatListResponse) || []);
  if (!DATA?.length) {
    return "HEHEHEHEHEHE";
  }
  const filtered = DATA?.filter((item) =>
    item?.name?.toLowerCase().includes(search.toLowerCase()),
  );

  const onRefresh = () => {
    refetch();
  };
  console.log(data);
  return (
    <View className="flex-1 bg-pink-600">
      <SafeAreaView className="bg-pink-600">
        <View className="px-5 pt-3">
          <View className="flex-row items-center justify-between pb-2">
            <Text className="text-white text-2xl font-bold">Thread</Text>
            <View className="flex flex-row items-center gap-4">
              <MaterialCommunityIcons name="camera" size={26} color={"white"} />
              <ThreeDotMenu
                options={[
                  {
                    label: "New group",
                    onPress: () => console.log("NewGroup"),
                  },
                  {
                    label: "Profile",
                    onPress: () => console.log("Profile"),
                  },
                  {
                    label: "Link device",
                    onPress: () => console.log("LinkDevice"),
                  },
                  {
                    label: "Settings",
                    onPress: () => console.log("Settings"),
                  },
                ]}
              />
            </View>
          </View>

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search..."
            placeholderTextColor="gray"
            className="text-black py-3 rounded-full outline-none bg-white px-3"
          />
        </View>
      </SafeAreaView>

      <View className="flex-1 bg-white">
        <StorySection />
        <FlatList
          data={filtered}
          keyExtractor={(item) => item?._id!}
          extraData={filtered}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={onRefresh} />
          }
          contentContainerStyle={{
            padding: 16,
            paddingBottom: 20,
          }}
          renderItem={({ item }) => (
            <Pressable
              className="flex-row items-center bg-white rounded-2xl mb-3"
              onPress={() =>
                router.push({
                  pathname: "/chats/[id]",
                  params: {
                    id: item?._id as string, // conversation id
                    type: "conversation",
                    userId: item?.participant?._id, // recepant id
                  },
                })
              }
            >
              <Image
                source={{ uri: item?.participant?.profileImage }}
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 24,
                  marginRight: 12,
                }}
              />
              <View className="flex-1">
                <Text className="text-black font-semibold  text-lg">
                  {item?.name}
                </Text>

                <View className="flex-row items-center gap-2">
                  <Text
                    className="text-gray-500 text-[15px] mt-1"
                    numberOfLines={1}
                  >
                    {item?.lastMessage?.text}
                  </Text>
                  <Text className="text-gray-400 text-xs">
                    {moment(item?.lastMessage?.createdAt).format("D MMM H:mm")}
                  </Text>
                </View>
              </View>
              <View className="ml-2">
                <Ionicons name="checkmark-done" size={18} color={"#db2777"} />
              </View>
            </Pressable>
          )}
        />
      </View>
    </View>
  );
}
