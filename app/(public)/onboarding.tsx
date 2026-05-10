import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Onboarding() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-pink-50">
      {/* 🔥 background glow */}
      <View className="absolute -top-20 -left-20 w-72 h-72 bg-pink-300 rounded-full opacity-30 blur-3xl" />
      <View className="absolute top-40 -right-20 w-72 h-72 bg-pink-400 rounded-full opacity-20 blur-3xl" />

      <View className="flex-1 items-center justify-center px-6">
        {/* 🔥 Badge */}
        <View className="bg-white/80 px-4 py-2 rounded-full mb-6 shadow-sm">
          <Text className="text-pink-600 font-semibold">
            ✨ New Social Experience
          </Text>
        </View>

        {/* App Title */}
        <Text className="text-7xl font-extrabold text-pink-600 tracking-tight">
          Thread
        </Text>

        {/* Subtitle */}
        <Text className="text-gray-600 text-center mt-5 text-base leading-6 px-4">
          Stay connected instantly with people you care about
        </Text>

        {/* Feature Cards */}
        <View className="mt-12 w-full flex flex-col gap-2">
          <View className="bg-white/90 p-4 rounded-2xl border border-pink-100 shadow-sm">
            <Text className="font-semibold text-gray-800">⚡ Instant Chat</Text>
            <Text className="text-gray-500 text-sm mt-1">
              Lightning fast messaging experience.
            </Text>
          </View>

          <View className="bg-white/90 p-4 rounded-2xl border border-pink-100 shadow-sm">
            <Text className="font-semibold text-gray-800">
              🔐 Private & Secure
            </Text>
            <Text className="text-gray-500 text-sm mt-1">
              End-to-end encrypted conversations.
            </Text>
          </View>

          <View className="bg-white/90 p-4 rounded-2xl border border-pink-100 shadow-sm">
            <Text className="font-semibold text-gray-800">📞 Calls</Text>
            <Text className="text-gray-500 text-sm mt-1">
              Voice & video anytime anywhere.
            </Text>
          </View>
        </View>

        {/* footer hint */}
        <Text className="text-xs text-gray-400 mt-8">
          Built for real-time human connection
        </Text>
      </View>

      {/* CTA */}
      <View className="px-6 pb-12">
        <Pressable
          className="bg-pink-600 py-4 rounded-2xl shadow-lg "
          onPress={() => router.push("/get-start")}
        >
          <Text className="text-center text-white font-semibold text-lg">
            Get Started
          </Text>
        </Pressable>

        <Text className="text-center text-gray-400 text-xs mt-3">
          No ads • No spam • Just connection
        </Text>
      </View>
    </SafeAreaView>
  );
}
