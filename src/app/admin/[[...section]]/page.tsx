import Workspace from "../Workspace";
import { Suspense } from "react";
import "../admin.css";
import "../portal.css";
export const metadata = {
  title: "WDLA Admin",
  robots: { index: false, follow: false },
};
export default function Admin() {
  return (
    <Suspense fallback={<p>Opening workspace…</p>}>
      <Workspace />
    </Suspense>
  );
}
