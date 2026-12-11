/**
 * A patient booking an appointment over WhatsApp, drawn in HTML/CSS.
 * WhatsApp-like styling, but no WhatsApp logo or branding, so it doesn't pass
 * as an official screenshot. The clinic and people are fictional.
 */
import styles from "./PhoneChat.module.css";

type Msg =
  | { from: "patient"; text: string; time: string }
  | { from: "clinic"; text: string; time: string; buttons?: string[] };

const conversation: Msg[] = [
  { from: "patient", text: "Hi", time: "11:02 PM" },
  {
    from: "clinic",
    text: "Hi Priya! 👋 Welcome to Sunrise Family Clinic. What would you like to do?",
    time: "11:02 PM",
    buttons: ["Book appointment", "My appointments", "Clinic info"],
  },
  { from: "patient", text: "Book appointment", time: "11:02 PM" },
  {
    from: "clinic",
    text: "Which doctor would you like to see?",
    time: "11:02 PM",
    buttons: ["Dr. Anil Kumar – General Physician", "Dr. Meera Rao – Paediatrics"],
  },
  { from: "patient", text: "Dr. Meera Rao – Paediatrics", time: "11:03 PM" },
  {
    from: "clinic",
    text: "Morning or evening session?",
    time: "11:03 PM",
    buttons: ["Morning", "Evening"],
  },
  { from: "patient", text: "Evening", time: "11:03 PM" },
  {
    from: "clinic",
    text: "Available on Thu 14 Dec. Pick a time:",
    time: "11:03 PM",
    buttons: ["6:00 PM", "6:30 PM", "7:00 PM"],
  },
  { from: "patient", text: "6:30 PM", time: "11:03 PM" },
  {
    from: "clinic",
    text: "✅ Booked: Dr. Meera Rao, Thu 14 Dec, 6:30 PM. Booking ID SFC-4821. Reply 'reception' anytime to talk to us.",
    time: "11:03 PM",
  },
];

function Ticks() {
  return (
    <svg className={styles.ticks} viewBox="0 0 16 11" aria-hidden="true" focusable="false">
      <path
        d="M11.07.65 4.98 8.18 2.32 5.7l-.9.97 3.68 3.43L12.1 1.5z M14.9.65 8.8 8.18l-.86-.8-.9.98 1.88 1.75L15.92 1.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function PhoneChat({
  className = "",
  start = "end",
}: {
  className?: string;
  /** Which part of the chat is in view first: the confirmation (end) or the greeting (start). */
  start?: "start" | "end";
}) {
  return (
    <figure className={`${styles.figure} ${className}`}>
      <div className={styles.phone}>
        <div className={styles.screen}>
          <div className={styles.status} aria-hidden="true">
            <span>11:03</span>
            <span className={styles.island} />
            <span className={styles.statusIcons}>
              <i className={styles.signal} />
              <i className={styles.battery} />
            </span>
          </div>

          <div className={styles.chatHeader}>
            <span className={styles.back} aria-hidden="true">
              ‹
            </span>
            <span className={styles.avatar} aria-hidden="true">
              SF
            </span>
            <span className={styles.who}>
              <span className={styles.name}>Sunrise Family Clinic</span>
              <span className={styles.sub}>powered by Practice Up</span>
            </span>
          </div>

          <div
            className={`${styles.scroller} ${start === "start" ? styles.fromStart : ""}`}
            tabIndex={0}
            role="region"
            aria-label="Example WhatsApp conversation: a patient books an appointment"
          >
            <ol className={styles.chat}>
              <li className={styles.day} aria-hidden="true">
                <span>Today</span>
              </li>
              {conversation.map((m, i) =>
                m.from === "patient" ? (
                  <li key={i} className={`${styles.row} ${styles.out}`}>
                    <p className={styles.bubble}>
                      <span className="visually-hidden">Patient: </span>
                      {m.text}
                      <span className={styles.meta}>
                        {m.time}
                        <Ticks />
                      </span>
                    </p>
                  </li>
                ) : (
                  <li key={i} className={`${styles.row} ${styles.in}`}>
                    <div className={styles.group}>
                      <p className={styles.bubble}>
                        <span className="visually-hidden">Clinic: </span>
                        {m.text}
                        <span className={styles.meta}>{m.time}</span>
                      </p>
                      {m.buttons && (
                        <ul className={styles.buttons} aria-label="Reply options">
                          {m.buttons.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ),
              )}
            </ol>
          </div>

          <div className={styles.composer} aria-hidden="true">
            <span>Message</span>
          </div>
        </div>
      </div>
      <figcaption className={styles.caption}>
        An example booking. Scroll the chat to see all of it. Sunrise Family Clinic and Priya are made up.
      </figcaption>
    </figure>
  );
}
