import type { Room } from "@/types/room";
import type { Booking } from "@/types/booking";

const apiUrl = import.meta.env.VITE_API_URL;

export type CreateBookingInput = Omit<Booking, "id" | "createdAt">;

export async function fetchRooms(): Promise<Room[]> {
  const res = await fetch(`${apiUrl}/rooms`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return res.json() as Promise<Room[]>;
}

export async function createBooking(
  booking: CreateBookingInput,
): Promise<Booking> {
  const res = await fetch(`${apiUrl}/bookings`, {
    method: "POST",
    headers: {
      " Content-Type": "application/json",
    },
    body: JSON.stringify(booking),
  });

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return res.json() as Promise<Booking>;
}
