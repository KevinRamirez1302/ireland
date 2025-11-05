import { Hero } from './views/hero';
import { FestiveFest } from './views/festiveFest';
import { Decorations } from './views/decorations';
import { Food } from './views/food';
import { Celebrations } from './views/celebrations';

export default function Home() {
  return (
    <>
      <Hero />
      <FestiveFest />
      <Decorations />
      <Food />
      <Celebrations />
    </>
  );
}
