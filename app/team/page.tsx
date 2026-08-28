import Footer from "../components/footer";
import TeamSelector from "../components/teams/TeamSelector";

export default function TeamsPage() {
  return (
    <main className="min-h-screen flex flex-col justify-between bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white">
      <TeamSelector />
      <Footer />
    </main>
  );
}
