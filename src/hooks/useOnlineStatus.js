import { useSyncExternalStore, useDebugValue } from "react";
function subscribe(notify) {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);
  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
}
const getSnapshot = () => navigator.onLine;
export function useOnlineStatus() {
  const online = useSyncExternalStore(subscribe, getSnapshot, () => true);
  useDebugValue(online ? "Online" : "Offline");
  return online;
}
