import {
  useResendOTPCodeMutation,
  useVerifyOTPMutation,
} from "@/redux/features/auth.features";
import { useAuth } from "@/store/auth";
import { useEmailStore } from "@/store/verify";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

export default function GetStartedOtpPart() {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const router = useRouter();
  const inputs = useRef<(TextInput | null)[]>([]);
  const { email, clearEmail } = useEmailStore();

  const [mutateAsync, { isLoading }] = useVerifyOTPMutation();
  const [resendOtp] = useResendOTPCodeMutation();
  const { login } = useAuth();
  // ================= TIMER =================
  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  // ================= OTP CHANGE =================
  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (text: string, index: number) => {
    if (!text && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  // ================= VERIFY OTP =================
  const handleOtpSubmit = async () => {
    const formatOtp = otp.join("");

    try {
      const result = await mutateAsync({
        otp: formatOtp,
        email,
      }).unwrap();

      if (result?.success) {
        clearEmail();
        login(result?.data?.token);
        setTimeout(() => {
          router.push("/(private)/(tabs)");
        }, 2000);
      }
    } catch (error: any) {
      Alert.alert(
        "Verification Failed",
        error?.data?.message || "Invalid or expired OTP. Please try again.",
      );
    }
  };

  // ================= RESEND OTP =================
  const handleResendOtp = async () => {
    if (!canResend) return;

    try {
      const result = await resendOtp({ email }).unwrap();

      if (result?.success) {
        // reset timer
        setTimeLeft(60);
        setCanResend(false);
        setOtp(["", "", "", "", "", ""]);
      }
    } catch (error: any) {
      console.log(error);
      Alert.alert(
        "Error",
        error?.data?.message || "Failed to resend OTP. Try again later.",
      );
    }
  };

  // ================= UI =================
  return (
    <View className="flex-1 justify-center px-6 bg-pink-50">
      <View className="bg-white p-6 rounded-3xl shadow-lg border border-pink-100">
        <Text className="text-3xl font-extrabold text-pink-600 text-center">
          Verify OTP
        </Text>

        <Text className="text-gray-500 text-center mt-2">
          Enter the 6-digit code sent to your email
        </Text>

        {/* TIMER */}
        <Text className="text-center mt-3 text-pink-500 font-semibold">
          {canResend
            ? "You can resend OTP now"
            : `Resend available in ${timeLeft}s`}
        </Text>

        {/* OTP INPUTS */}
        <View className="flex-row justify-between mt-8">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputs.current[index] = ref;
              }}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === "Backspace") {
                  handleBackspace(digit, index);
                }
              }}
              keyboardType="number-pad"
              maxLength={1}
              className="w-12 h-14 text-center text-xl font-bold bg-gray-50 border border-gray-200 rounded-xl"
            />
          ))}
        </View>

        {/* RESEND */}
        <Pressable
          onPress={handleResendOtp}
          disabled={!canResend}
          className="mt-6"
        >
          <Text
            className={`text-center font-semibold ${
              canResend ? "text-pink-600" : "text-gray-400"
            }`}
          >
            Resend OTP
          </Text>
        </Pressable>

        {/* VERIFY BUTTON */}
        <Pressable
          onPress={handleOtpSubmit}
          className="bg-pink-600 py-4 rounded-2xl mt-6"
        >
          <Text className="text-center text-white font-semibold text-lg">
            {isLoading ? "Verifying..." : "Verify"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
