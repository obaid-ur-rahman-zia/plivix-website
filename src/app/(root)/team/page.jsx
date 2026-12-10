import TeamPage from "@/components/site/team/TeamPage";
import { getLocale } from "@/lib/i18n/server";
import { localizeRows, TEAM_FIELDS } from "@/lib/i18n/localize";
import { getTeam } from "@/lib/supabase/queries";

export const revalidate = 3600;

const description = "Meet the Plivix team: the people who design and build your product, from the first call to launch day.";

export const metadata = {
  title: "Team — Plivix Technologies",
  description,
  openGraph: { title: "Team — Plivix Technologies", description, url: "https://www.plivix-tech.com/team" },
  alternates: { canonical: "https://www.plivix-tech.com/team" },
};

export default async function Team() {
  const [rows, locale] = await Promise.all([getTeam(), getLocale()]);
  return <TeamPage team={localizeRows(rows, TEAM_FIELDS, locale)} />;
}
