import { useGetStartedMutation } from "@/redux/features/auth.features";
import { useEmailStore } from "@/store/verify";
import React, { Dispatch, SetStateAction, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import CountryPicker from "react-native-country-picker-modal";

export default function GetStartedPhoneNumberPart({
  setPage,
}: {
  setPage: Dispatch<SetStateAction<number>>;
}) {
  const [country, setCountry] = useState<any>({
    cca2: "BD",
    callingCode: ["880"],
  });
  const [mutateAsync, { isLoading }] = useGetStartedMutation();
  const [phone, setPhone] = useState("1407128177");
  const [email, setEmail] = useState("mahbubulhasdan604@gmail.com");
  const { setEmailStore } = useEmailStore();
  const handleGetCode = async () => {
    if (!phone || !email) {
      Alert.alert(
        "Missing Information",
        "Please enter both your phone number and email address to continue.",
      );
      return;
    }
    const payload = {
      phoneNumber: `${country.callingCode[0]}${phone}`,
      email,
    };
    try {
      const result = await mutateAsync(payload).unwrap();
      if (result?.success) {
        setEmailStore(result?.data?.email);
        return setPage(2);
      }
    } catch (error: any) {
      console.log(error);
      Alert.alert("Error", error?.data?.message || "Failed to send message");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1"
    >
      <View className="absolute -top-20 -left-20 w-72 h-72 bg-pink-300 rounded-full opacity-30 blur-3xl" />
      <View className="absolute top-40 -right-20 w-72 h-72 bg-pink-400 rounded-full opacity-20 blur-3xl" />
      <View className="flex-1 justify-center px-2">
        <View className="bg-white rounded-xl p-6 shadow border border-pink-100">
          <View className="items-center mb-8">
            <Text className="text-5xl font-extrabold text-pink-600">
              Thread
            </Text>
            <Text className="text-gray-500 text-sm mt-2">
              Enter your phone number to continue
            </Text>
          </View>

          <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-2xl px-3 h-14">
            <CountryPicker
              countryCode={country?.cca2 || "BD"}
              withFilter
              withFlag
              withCallingCodeButton
              onSelect={(c) => {
                setCountry(c);
              }}
            />

            <View className="w-[1px] h-6 bg-gray-300 mx-2" />

            <TextInput
              placeholder="Enter phone number"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              className="flex-1 text-black text-base"
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-2xl px-3 h-14 mt-4">
            <TextInput
              placeholder="Enter Email "
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              className="flex-1 text-black text-base"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <Text className="text-gray-400 mt-3">
            We will send a verification code to this email
          </Text>

          <Pressable
            onPress={handleGetCode}
            className="bg-pink-600 py-4 rounded-2xl mt-8"
          >
            <Text className="text-center text-white font-semibold text-lg">
              {isLoading ? "Sending..." : "Get OTP"}
            </Text>
          </Pressable>

          <Text className="text-center text-gray-400 mt-4">
            By continuing, you agree to our Terms & Privacy Policy
          </Text>
        </View>
      </View>
      <View className="absolute -bottom-20 -right-20 w-72 h-72 bg-pink-300 rounded-full opacity-30 blur-3xl" />
      <View className="absolute -bottom-40 -left-40 w-72 h-72 bg-pink-400 rounded-full opacity-20 blur-3xl" />
    </KeyboardAvoidingView>
  );
}
