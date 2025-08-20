export type AppRole = "ADMIN" | "EMPLOYEE" | "COLLECTOR";

export function canEditReport(role: AppRole, isOwnStore: boolean, isToday: boolean, hasOverride: boolean): boolean {
  if (role === "ADMIN") return true;
  if (role === "COLLECTOR") return false;
  if (role === "EMPLOYEE") {
    // Past-day editing is NOT allowed for employees; only today allowed, unless admin override provided by admin
    if (isOwnStore && (isToday && hasOverride === false)) return true;
  }
  return false;
}

export function canManageFields(role: AppRole): boolean {
  return role === "ADMIN";
}

export function canRecordCollection(role: AppRole): boolean {
  return role === "COLLECTOR" || role === "ADMIN";
}

export function canManageUnlockedPhoneSales(role: AppRole): boolean {
  return role === "ADMIN";
}

export function canManageOffPosSales(role: AppRole): boolean {
  return role === "ADMIN";
}

