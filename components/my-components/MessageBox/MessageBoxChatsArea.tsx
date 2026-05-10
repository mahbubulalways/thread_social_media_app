import { useAuth } from "@/store/auth";
import { useChatStore } from "@/store/chatStore";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import moment from "moment";
import { useEffect, useRef } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";

type TChatArea = {
  keyboardHeight: number;
  refetch: () => void;
  isLoading: boolean;
};
export default function MessageBoxChatsArea({
  keyboardHeight,
  refetch,
  isLoading,
}: TChatArea) {
  const myId = useAuth((s) => s.user?._id);

  const { messages } = useChatStore();
  const listRef = useRef<FlatList>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messages?.length) {
      const timer = setTimeout(() => {
        listRef.current?.scrollToEnd({ animated: true });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [messages?.length, keyboardHeight]);

  const onRefresh = () => {
    refetch();
  };

  return (
    <View
      className="flex-1"
      style={{ paddingBottom: keyboardHeight ? keyboardHeight : 0 }}
    >
      {!messages?.length ? (
        <View className="flex-1 items-center justify-center px-6">
          <MaterialCommunityIcons
            name="message-text-outline"
            size={70}
            color="#db2777"
          />

          <Text className="text-lg font-semibold text-gray-700 mt-4">
            No messages yet
          </Text>

          <Text className="text-gray-500 text-center mt-2">
            Start a conversation now and say hello 👋
          </Text>
        </View>
      ) : (
        <FlatList
          ref={listRef}
          scrollEventThrottle={16}
          data={messages}
          contentContainerStyle={{
            padding: 16,
            flexGrow: 1,
          }}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={onRefresh} />
          }
          extraData={messages}
          keyExtractor={(item) => item?._id}
          renderItem={({ item }) => (
            <View
              className={`mb-3 max-w-[80%] ${
                item?.senderId === myId ? "self-end" : "self-start"
              }`}
            >
              <View
                className={`px-4 py-3 rounded-2xl shadow-sm ${
                  item?.senderId === myId
                    ? "bg-pink-600 rounded-br-none"
                    : "bg-white rounded-bl-none"
                }`}
              >
                <Text
                  className={
                    item?.senderId === myId ? "text-white" : "text-black"
                  }
                >
                  {item?.content}
                </Text>
              </View>

              <Text className="text-xs text-gray-500 mt-1 px-1">
                {moment(item?.createdAt).format("D MMM H:mm")}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
