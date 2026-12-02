import { TitleWall } from "@/components/TitleWall";
import { Wing } from "@/components/Wing";
import { InteractiveRoom } from "@/components/InteractiveRoom";
import { Chronology } from "@/components/Chronology";
import { Desk } from "@/components/Desk";

export default function Home() {
  return (
    <main>
      <TitleWall />
      <Wing />
      <InteractiveRoom />
      <Chronology />
      <Desk />
    </main>
  );
}
