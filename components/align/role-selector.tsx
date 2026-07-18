import { ALL_ROLES, ROLE_LABELS } from "@/lib/types";
import type { Role } from "@/lib/types";

export function RoleSelector({
  selected,
  onChange,
}: {
  selected: Role[];
  onChange: (roles: Role[]) => void;
}) {
  function toggle(role: Role) {
    if (selected.includes(role)) {
      onChange(selected.filter((r) => r !== role));
    } else {
      onChange([...selected, role]);
    }
  }

  return (
    <fieldset>
      <legend className="text-sm font-medium text-ink">Teams involved</legend>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {ALL_ROLES.map((role) => {
          const id = `role-${role}`;
          return (
            <label
              key={role}
              htmlFor={id}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-ink hover:bg-surface has-[:checked]:border-accent has-[:checked]:bg-accent-soft"
            >
              <input
                id={id}
                type="checkbox"
                checked={selected.includes(role)}
                onChange={() => toggle(role)}
                className="h-4 w-4 rounded border-border-strong text-accent focus:ring-accent"
              />
              {ROLE_LABELS[role]}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
