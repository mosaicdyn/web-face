import type { BodyCatalog } from '../types';
import Lineups from '../features/Lineups.astro';
import Smokes from '../features/Smokes.astro';
import Flashes from '../features/Flashes.astro';
import HeGrenades from '../features/HeGrenades.astro';
import Molotovs from '../features/Molotovs.astro';
import Tactics from '../features/Tactics.astro';
import Setups from '../features/Setups.astro';
import AiCoach from '../features/AiCoach.astro';
import About from '../features/About.astro';
import Binds from '../guides/Binds.astro';
import Guides from '../guides/Guides.astro';
import Practice from '../guides/Practice.astro';
import LevelTen from '../guides/LevelTen.astro';
import TrainingPlan from '../guides/TrainingPlan.astro';
import DemoReview from '../guides/DemoReview.astro';
import Calculator from '../guides/Calculator.astro';
import Updates from '../../sections/updates/Updates.astro';
export const bodies: BodyCatalog = {
  lineups: Lineups,
  smokes: Smokes,
  flashes: Flashes,
  'he-grenades': HeGrenades,
  molotovs: Molotovs,
  tactics: Tactics,
  setups: Setups,
  'ai-coach': AiCoach,
  about: About,
  binds: Binds,
  guides: Guides,
  practice: Practice,
  level10: LevelTen,
  'training-plan': TrainingPlan,
  'demo-review': DemoReview,
  calculator: Calculator,
  updates: Updates,
};
