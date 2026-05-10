import MessageBoxChatsArea from "@/components/my-components/MessageBox/MessageBoxChatsArea";
import MessageBoxHeader from "@/components/my-components/MessageBox/MessageBoxHeader";
import MessageInputSection from "@/components/my-components/MessageBox/MessageInputSection";
import { TMessage } from "@/interface";
import { useLoadConversationQuery } from "@/redux/features/conversation.feature";
import { useChatStore } from "@/store/chatStore";
import { refreshContacts } from "@/utils/contracts.service";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Keyboard, View } from "react-native";

export default function Chat() {
  // GET  QUERIES FROM DYNAMIC ROUTE
  const { id: conversationId, type: idType, userId } = useLocalSearchParams();
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const translateY = useRef(new Animated.Value(0)).current;

  // FETCH CONVERSATIONS FOR CHAT AREA

  const resolveId = idType === "user" ? userId : conversationId;
  const {
    data,
    isLoading: conversationLoading,
    refetch,
  } = useLoadConversationQuery(
    { idType, resolveId },
    { refetchOnMountOrArgChange: true },
  );
  const payload = data?.data?.messages as TMessage[];
  const { setMessages, joinRoom } = useChatStore();

  // JOIN ROOM EVENT FOR JOIN BACKEND CONVERSATION ROOM
  useEffect(() => {
    if (payload?.length) {
      setMessages(payload || []);
    }
    if (data?.data?.conversationId) {
      joinRoom(data.data.conversationId);
    }
  }, [payload, data?.data?.conversationId, joinRoom, setMessages]);

  // REFRESH THE CONTRACTS SYSTEM WHEN UI RENDER
  useEffect(() => {
    refreshContacts();
  }, []);

  // KEYBOARD ANIMATE FOR INPUT FIELD AND SET HEIGHT TO CHAT AREA WHEN KEYBOARD OPEN
  useEffect(() => {
    const show = Keyboard.addListener("keyboardDidShow", (e) => {
      setKeyboardHeight(e.endCoordinates.height);
      Animated.timing(translateY, {
        toValue: -e.endCoordinates.height,
        duration: 200,
        useNativeDriver: true,
      }).start();
    });
    const hide = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardHeight(0);
      Animated.timing(translateY, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    });

    return () => {
      show.remove();
      hide.remove();
    };
  }, [translateY]);

  return (
    <View className="flex-1 bg-[#E5DDD5]">
      <MessageBoxHeader idType={idType as string} userId={userId as string} />

      <MessageBoxChatsArea
        refetch={refetch}
        isLoading={conversationLoading}
        keyboardHeight={keyboardHeight}
      />

      <Animated.View
        style={{
          transform: [{ translateY }],
        }}
      >
        <MessageInputSection id={userId as string} />
      </Animated.View>
    </View>
  );
}
