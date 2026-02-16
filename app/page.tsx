import { HeroArea } from "./components/hero-area";
import { SocialIcons } from "./components/social-icons";
import { TypewriterText } from "./components/typewriter-text";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <main className="flex min-h-screen min-w-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <TypewriterText />
        <HeroArea />
        <SocialIcons />
      </main>
    </div>
  );
}
