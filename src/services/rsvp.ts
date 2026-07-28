export type RsvpPayload = {
  fullName: string;
  attendance: "yes" | "no";
  meal: string;
  drinks: string[];
  transfer: "yes" | "no";
  companions: number;
  message: string;
  submittedAt: string;
};

const STORAGE_KEY = "wedding-rsvp-responses";

export async function submitRsvp(payload: RsvpPayload): Promise<void> {
  await new Promise((resolve) => window.setTimeout(resolve, 850));
  const previous = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as RsvpPayload[];
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...previous, payload]));
}
