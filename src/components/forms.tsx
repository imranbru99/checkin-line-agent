"use client";

import { useActionState } from "react";
import { savePreferences, saveProfile } from "@/server/account-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import type { FormState } from "@/lib/types";

const empty: FormState = { error: "" };

function Pending({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button className="btn btn-violet" type="submit" disabled={pending}>
      {pending ? "Saving" : label}
    </button>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, empty);
  return (
    <form action={action} className="fields">
      <input type="hidden" name="next" value={next} />
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <Pending pending={pending} label="Sign in" />
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} />
      </label>
      <Pending pending={pending} label="Open a book" />
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <div className="inline-fields">
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" required />
        </label>
      </div>
      <label>
        Subject
        <input name="subject" required />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={12} />
      </label>
      <Pending pending={pending} label="Send to the desk" />
    </form>
  );
}

export function ProfileForm({ name, phone, address }: { name: string; phone: string; address: string }) {
  const [state, action, pending] = useActionState(saveProfile, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={phone} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={address} />
      </label>
      <Pending pending={pending} label="Save profile" />
    </form>
  );
}

export function PreferencesForm({ notifyOnWord }: { notifyOnWord: boolean }) {
  const [state, action, pending] = useActionState(savePreferences, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label className="check-list">
        <span style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <input type="checkbox" name="notifyOnWord" defaultChecked={notifyOnWord} style={{ width: "auto" }} />
          Tell me in the book when DAY_WORD stores a mood word
        </span>
      </label>
      <label>
        Current password
        <input name="password" type="password" autoComplete="current-password" />
      </label>
      <label>
        New password
        <input name="nextPassword" type="password" autoComplete="new-password" />
      </label>
      <p className="muted">Leave the password fields empty to keep the current password.</p>
      <Pending pending={pending} label="Save preferences" />
    </form>
  );
}
