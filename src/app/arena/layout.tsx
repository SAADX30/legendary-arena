import { redirect } from "next/navigation";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { getSession } from "@/lib/session";
import { getUserById } from "@/lib/users";

export default async function ArenaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/login");
  // Stale cookie protection (e.g. after a dev restart wipes the in-memory user
  // store): if the session points to a user that no longer exists, ask the
  // visitor to log in again. The cookie itself gets overwritten on next login.
  if (!getUserById(session.userId)) redirect("/login");

  return (
    <>
      <NavBar variant="arena" />
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}
