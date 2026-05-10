import GetStartedOtpPart from "@/components/my-components/GetStarted/GetStartedOtpPart";
import GetStartedPhoneNumberPart from "@/components/my-components/GetStarted/GetStartedPhoneNumberPart";
import RefreshWrapper from "@/components/my-components/RefreshWrapper";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GetStarted() {
  const [page, setPage] = useState(1);
  let content;
  switch (page) {
    case 1:
      content = <GetStartedPhoneNumberPart setPage={setPage} />;

      break;
    case 2:
      content = <GetStartedOtpPart />;

      break;

    default:
      break;
  }
  return (
    <SafeAreaView className="flex-1 bg-pink-50">
      <RefreshWrapper>{content}</RefreshWrapper>
    </SafeAreaView>
  );
}
