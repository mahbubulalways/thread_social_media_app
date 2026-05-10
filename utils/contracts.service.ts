import * as Contacts from "expo-contacts";
import { Alert } from "react-native";
import { normalizePhoneNumbers } from "./normalizePhoneNumbers";

/* ================= GLOBAL CACHE ================= */
let contactMap = new Map<string, string>();
let isLoaded = false;

/* ================= LOAD CONTACTS ================= */
export const loadContacts = async (): Promise<void> => {
  if (isLoaded) return;

  const { status } = await Contacts.requestPermissionsAsync();

  if (status !== "granted") {
    Alert.alert("Permission Required", "Allow contacts access");
    return;
  }

  const { data } = await Contacts.getContactsAsync({
    fields: [Contacts?.Fields?.PhoneNumbers, Contacts?.Fields?.Name],
  });

  const map = new Map<string, string>();

  const normalized = normalizePhoneNumbers(data);
  normalized.forEach((item) => {
    if (item?.phone) {
      map.set(item?.phone, item?.name);
    }
  });
  contactMap = map;
  isLoaded = true;
};

/* ================= FAST LOOKUP ================= */
export const getContactNameByPhone = (phone: string): string | null => {
  return contactMap?.get(phone) || null;
};

/* ================= RESET ================= */
export const refreshContacts = async () => {
  isLoaded = false;
  contactMap.clear();
  await loadContacts();
};
