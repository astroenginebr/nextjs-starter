import type { AccessState } from "./webhook";

interface DemoState {
  processedEvents: Set<string>;
  accessByUser: Map<string, AccessState>;
}

const globalDemo = globalThis as typeof globalThis & { __astroDemoState?: DemoState };

function state(): DemoState {
  globalDemo.__astroDemoState ??= { processedEvents: new Set(), accessByUser: new Map() };
  return globalDemo.__astroDemoState;
}

export function applyDemoEvent(eventId: string, userId: string, access: AccessState) {
  const current = state();
  if (current.processedEvents.has(eventId)) return { duplicate: true };
  current.processedEvents.add(eventId);
  if (access !== "unchanged") current.accessByUser.set(userId, access);
  return { duplicate: false };
}

