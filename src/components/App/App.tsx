import { BookingForm } from "@/components/BookingForm/BookingForm";
import styles from "./App.module.css";

export function App() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Guest House Admin</h1>
      <section className={styles.panel}>
        <h2 className={styles.heading}>New booking</h2>
        <BookingForm />
      </section>
    </main>
  );
}
