type Contact = {
  name?: string;
  phoneNumbers?: { number?: string }[];
};

export type NormalizedContact = {
  name: string;
  phone: string;
};

export function normalizePhoneNumbers(
  contacts: Contact[],
): NormalizedContact[] {
  const result: NormalizedContact[] = [];

  contacts.forEach((item) => {
    const name = item?.name || "Unknown";

    (item.phoneNumbers || []).forEach((phone) => {
      let n = phone?.number || "";

      // keep only digits
      n = n.replace(/\D/g, "");

      // normalize to BD format 880XXXXXXXXX
      if (n.startsWith("01")) {
        n = "880" + n.slice(1);
      }

      // keep only valid BD numbers
      if (n.startsWith("880") && n.length === 13) {
        result.push({
          name,
          phone: n,
        });
      }
    });
  });

  // remove duplicates by phone
  const unique = new Map<string, NormalizedContact>();

  result.forEach((item) => {
    unique.set(item.phone, item);
  });

  return Array.from(unique.values());
}
