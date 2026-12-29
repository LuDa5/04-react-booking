import styles from "./BookingForm.module.css";
import type { Room } from "@/types/room";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { createBooking } from "@/services/bookingService";
import { toast } from "sonner";

type BookingFormProps = {
  rooms: Room[];
};

const bookingSchema = z.object({
  roomId: z.string().min(1, { error: "Select a room" }),
  name: z
    .string()
    .trim()
    .min(2, { error: "At least 2 characters" })
    .max(50, { error: "Up to 50 characters" }),
  phone: z
    .string()
    .regex(/^\+380\d{9}$/, { error: "Use the format +380XXXXXXXXX" }),
  email: z.email({ error: "Enter a valid email" }).or(z.literal("")),
  date: z
    .string()
    .min(1, { error: "Select a date" })
    .refine((date) => date >= new Date().toLocaleDateString("en-CA"), {
      error: "This date is in the past",
    }),
  guests: z.coerce.number().min(1, { error: "At least 1 guest" }),
  mealPlan: z.string().min(1, { error: "Choose a meal plan" }),
  extras: z.array(z.string()).optional().default([]),
  comment: z.string().trim().max(200, { error: "Up to 200 characters" }),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function BookingForm({ rooms }: BookingFormProps) {
  "use no memo";

  const fieldId = useId();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    mode: "onTouched",
    defaultValues: {
      roomId: "",
      name: "",
      phone: "",
      email: "",
      date: "",
      guests: 1,
      mealPlan: "",
      extras: [],
      comment: "",
    },
  });

  const roomFieldId = `${fieldId}-room`;
  const nameFieldId = `${fieldId}-name`;
  const phoneFieldId = `${fieldId}-phone`;
  const emailFieldId = `${fieldId}-email`;
  const dateFieldId = `${fieldId}-date`;
  const guestsFieldId = `${fieldId}-guests`;
  const commentFieldId = `${fieldId}-comment`;

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  async function handleFormSubmit(values: BookingFormValues) {
    try {
      const booking = await createBooking(values);
      toast.success(`Booking created: ${booking.name}, ${booking.date}`);
    } catch {
      setError("root", { message: "Could not create the booking." });
    }
  }

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor={roomFieldId}>
          Room
        </label>
        <select
          className={styles.input}
          id={roomFieldId}
          {...register("roomId")}
        >
          <option value="">Select a room</option>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name} ({room.capacity} guests, {room.price} грн/night)
            </option>
          ))}
        </select>
        {errors.roomId && (
          <p className={styles.error}>{errors.roomId.message}</p>
        )}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={nameFieldId}>
            Guest name
          </label>
          <input
            className={styles.input}
            type="text"
            id={nameFieldId}
            {...register("name")}
          />
          {errors.name && <p className={styles.error}>{errors.name.message}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={phoneFieldId}>
            Phone
          </label>
          <input
            id={phoneFieldId}
            className={styles.input}
            type="tel"
            placeholder="+380671234567"
            {...register("phone")}
          />
          {errors.phone && (
            <p className={styles.error}>{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={emailFieldId}>
          Email (optional)
        </label>
        <input
          id={emailFieldId}
          className={styles.input}
          type="email"
          {...register("email")}
        />
        {errors.email && <p className={styles.error}>{errors.email.message}</p>}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={dateFieldId}>
            Check-in date
          </label>
          <input
            id={dateFieldId}
            className={styles.input}
            type="date"
            {...register("date")}
          />
          {errors.date && <p className={styles.error}>{errors.date.message}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={guestsFieldId}>
            Guests
          </label>
          <input
            id={guestsFieldId}
            className={styles.input}
            type="number"
            {...register("guests")}
          />
          {errors.guests && (
            <p className={styles.error}>{errors.guests.message}</p>
          )}
        </div>
      </div>

      <fieldset className={styles.group}>
        <legend className={styles.label}>Meal plan</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input type="radio" value="room-only" {...register("mealPlan")} />
            Room only
          </label>
          <label className={styles.option}>
            <input type="radio" value="breakfast" {...register("mealPlan")} />
            Breakfast
          </label>
          <label className={styles.option}>
            <input
              type="radio"
              value="breakfast-dinner"
              {...register("mealPlan")}
            />
            Breakfast and dinner
          </label>
        </div>
        {errors.mealPlan && (
          <p className={styles.error}>{errors.mealPlan.message}</p>
        )}
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.label}>Extras (optional)</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input type="checkbox" value="parking" {...register("extras")} />
            Parking
          </label>
          <label className={styles.option}>
            <input type="checkbox" value="baby-cot" {...register("extras")} />
            Baby cot
          </label>
          <label className={styles.option}>
            <input
              type="checkbox"
              value="late-check-in"
              {...register("extras")}
            />
            Late check-in
          </label>
        </div>
        {errors.extras && (
          <p className={styles.error}>{errors.extras.message}</p>
        )}
      </fieldset>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={commentFieldId}>
          Comment (optional)
        </label>
        <textarea
          id={commentFieldId}
          className={styles.textarea}
          {...register("comment")}
        />
        {errors.comment && (
          <p className={styles.error}>{errors.comment.message}</p>
        )}
      </div>

      {errors.root && <p className={styles.formError}>{errors.root.message}</p>}
      <button className={styles.button} type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Booking..." : "Book"}
      </button>
    </form>
  );
}
