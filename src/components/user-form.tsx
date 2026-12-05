"use client";

import { useActionState } from "react";
import { saveUser } from "@/server/admin-actions";
import type { FormState } from "@/lib/types";

const empty: FormState = { error: "" };

export function UserForm({
  user,
  roles,
  allowAdminRole,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnWord: boolean;
  };
  roles: { id: string; name: string }[];
  allowAdminRole: boolean;
}) {
  const [state, action, pending] = useActionState(saveUser, empty);
  const choices = allowAdminRole ? roles : roles.filter((role) => role.name !== "ADMIN");
  return (
    <form action={action} className="fields">
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <div className="inline-fields">
        <label>
          Name
          <input name="name" defaultValue={user?.name || ""} required />
        </label>
        <label>
          Email
          <input name="email" type="email" defaultValue={user?.email || ""} required />
        </label>
      </div>
      <div className="inline-fields">
        <label>
          Phone
          <input name="phone" defaultValue={user?.phone || ""} />
        </label>
        <label>
          Role
          <select name="roleId" defaultValue={user?.roleId || choices[0]?.id}>
            {choices.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Address
        <input name="address" defaultValue={user?.address || ""} />
      </label>
      <label>
        {user ? "Replacement password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" required={!user} minLength={user ? undefined : 8} />
      </label>
      <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <input type="checkbox" name="active" defaultChecked={user ? user.active : true} style={{ width: "auto" }} />
        Account is active
      </label>
      <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <input type="checkbox" name="notifyOnWord" defaultChecked={user ? user.notifyOnWord : true} style={{ width: "auto" }} />
        Notify when DAY_WORD stores a mood word
      </label>
      <button className="btn btn-violet" type="submit" disabled={pending}>
        {pending ? "Saving" : user ? "Save person" : "Create person"}
      </button>
    </form>
  );
}
