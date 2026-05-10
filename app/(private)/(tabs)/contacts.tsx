import ThreeDotMenu from "@/components/my-components/Reusable/ThreeDotMenu";
import { useLazyGetMatchUsersQuery } from "@/redux/features/user.features";
import { normalizePhoneNumbers } from "@/utils/normalizePhoneNumbers";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Contacts from "expo-contacts";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ContactsScreen() {
  const [search, setSearch] = useState("");
  const [contacts, setContacts] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const [trigger, result] = useLazyGetMatchUsersQuery();
  const matchedUsers = result?.data || [];

  /* ================= LOAD CONTACTS ================= */
  const loadContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission required", "Please allow contacts access");
      return;
    }

    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.PhoneNumbers, Contacts.Fields.Image],
    });

    if (data?.length) {
      setContacts(data);
    }
  };

  /* ================= INIT LOAD ================= */
  useEffect(() => {
    loadContacts();
  }, []);

  /* ================= SYNC TO BACKEND ================= */
  useEffect(() => {
    if (contacts.length > 0) {
      const numbers = normalizePhoneNumbers(contacts);
      trigger(numbers);
    }
  }, [contacts, trigger]);

  /* ================= SEARCH ================= */
  const filtered = contacts.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase()),
  );

  /* ================= REFRESH HANDLER ================= */
  const onRefresh = async () => {
    try {
      setRefreshing(true);

      const { status } = await Contacts.requestPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permission required");
        return;
      }

      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers, Contacts.Fields.Image],
      });

      if (!data?.length) return;

      setContacts(data);

      // 👉 IMPORTANT: use fresh data here, NOT state
      const numbers = normalizePhoneNumbers(data);

      const res = await trigger(numbers).unwrap();
    } catch (error) {
      console.log("refresh error:", error);
      Alert.alert("Error", "Failed to refresh contacts");
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View className="flex-1 bg-pink-600">
      <SafeAreaView className="bg-pink-600">
        <View className="px-5 pt-3">
          <View className="flex-row items-center justify-between pb-2">
            <Text className="text-white text-2xl font-bold">Contacts</Text>

            <View className="flex-row items-center gap-4">
              <MaterialCommunityIcons
                name="account-plus"
                size={26}
                color="white"
              />

              <ThreeDotMenu
                options={[
                  { label: "New contact", onPress: () => console.log("New") },
                  { label: "Profile", onPress: () => console.log("Profile") },
                  { label: "Settings", onPress: () => console.log("Settings") },
                ]}
              />
            </View>
          </View>

          {/* SEARCH */}
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search contacts..."
            placeholderTextColor="gray"
            className="bg-white px-4 py-3 rounded-full text-black"
          />
        </View>
      </SafeAreaView>

      {/* LIST */}
      <View className="flex-1 bg-white px-3 pt-3">
        <FlatList
          data={matchedUsers?.data}
          keyExtractor={(item) => item?._id}
          refreshing={refreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={
            <Text className="text-center mt-10 text-gray-500">
              No matched users found dsds
            </Text>
          }
          renderItem={({ item }) => (
            <Pressable className="flex-row items-center bg-gray-50 p-3 mb-3 rounded-2xl">
              {/* IMAGE */}
              {item.profileImage ? (
                <Image
                  source={{ uri: item?.profileImage }}
                  className="w-14 h-14 rounded-full"
                />
              ) : (
                <View className="w-14 h-14 rounded-full bg-pink-500 items-center justify-center">
                  <Text className="text-white text-lg font-bold">
                    {(item?.nameYourPhone || item?.email)
                      ?.charAt(0)
                      ?.toUpperCase()}
                  </Text>
                </View>
              )}

              {/* INFO */}
              <View className="ml-3 flex-1">
                <Text className="text-black font-semibold text-base">
                  {item?.nameYourPhone || item?.email}
                </Text>

                <Text className="text-gray-500 text-sm">
                  {item?.phoneNumber}
                </Text>
              </View>

              {/* ACTIONS */}
              <View className="flex-row items-center gap-3">
                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: "/chats/[id]",
                      params: { id: "ueueue", type: "user", userId: item?._id },
                    })
                  }
                >
                  <MaterialCommunityIcons
                    name="message-text"
                    size={22}
                    color="#ec4899"
                  />
                </Pressable>
                <MaterialCommunityIcons
                  name="phone"
                  size={22}
                  color="#ec4899"
                />
                <MaterialCommunityIcons
                  name="video"
                  size={22}
                  color="#ec4899"
                />
              </View>
            </Pressable>
          )}
        />
      </View>
    </View>
  );
}
