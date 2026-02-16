import { SocialIcons } from "./components/social-icons";
import { TypewriterText } from "./components/typewriter-text";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen min-w-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <TypewriterText />
        <SocialIcons />
      </main>
    </div>
  );
}
