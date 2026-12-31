// Stand-in for next/navigation so the site can run as plain static files (hash routes).
import { useSyncExternalStore } from "react";
const read = () => { const h = location.hash.slice(1); return h === "work" ? "/work" : h.startsWith("work-") ? "/work/" + h.slice(5) : "/"; };
const sub = (f: () => void) => { addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); };
export const usePathname = () => useSyncExternalStore(sub, read);
const router = { push: (p: string) => { location.hash = p.replace(/^\//, "").replace("/", "-"); } };
export const useRouter = () => router;
