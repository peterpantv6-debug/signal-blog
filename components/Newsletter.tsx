"use client";

import { useState, type FormEvent } from "react";

export default function Newsletter() {
  const [joined, setJoined] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send the address to your mailing-list provider here.
    setJoined(true);
    e.currentTarget.reset();
  }

  return (
    <section className="newsletter" id="newsletter">
      <div className="wrap">
        <div className="newsletter-intro">
          <p className="eyebrow">THE SIGNAL LETTER</p>
          <h2>
            A little more signal.
            <br />
            A lot less noise.
          </h2>
          <p>A thoughtful note on tech, delivered every other Sunday.</p>
        </div>
        <form className="signup" onSubmit={onSubmit}>
          <div className="signup-field">
            <input type="email" required placeholder="Your email address" aria-label="Email address" autoComplete="email" />
            <button className="btn" type="submit">{"Join the list  ↗"}</button>
          </div>
          <small>{joined ? "Thanks! You’re on the list." : "No spam, ever. Unsubscribe whenever you like."}</small>
        </form>
      </div>
    </section>
  );
}
