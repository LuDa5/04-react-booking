import styles from "./BookingForm.module.css";

export function BookingForm() {
  return (
    <form className={styles.form} noValidate>
      <div className={styles.field}>
        <label className={styles.label}>Room</label>
        <select className={styles.input}>
          <option value="">Select a room</option>
        </select>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Guest name</label>
          <input className={styles.input} type="text" />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Phone</label>
          <input
            className={styles.input}
            type="tel"
            placeholder="+380671234567"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Email (optional)</label>
        <input className={styles.input} type="email" />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Check-in date</label>
          <input className={styles.input} type="date" />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Guests</label>
          <input className={styles.input} type="number" />
        </div>
      </div>

      <fieldset className={styles.group}>
        <legend className={styles.label}>Meal plan</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input type="radio" value="room-only" />
            Room only
          </label>
          <label className={styles.option}>
            <input type="radio" value="breakfast" />
            Breakfast
          </label>
          <label className={styles.option}>
            <input type="radio" value="breakfast-dinner" />
            Breakfast and dinner
          </label>
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.label}>Extras (optional)</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input type="checkbox" value="parking" />
            Parking
          </label>
          <label className={styles.option}>
            <input type="checkbox" value="baby-cot" />
            Baby cot
          </label>
          <label className={styles.option}>
            <input type="checkbox" value="late-check-in" />
            Late check-in
          </label>
        </div>
      </fieldset>

      <div className={styles.field}>
        <label className={styles.label}>Comment (optional)</label>
        <textarea className={styles.textarea} />
      </div>

      <button className={styles.button} type="submit">
        Book
      </button>
    </form>
  );
}
