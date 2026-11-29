import { initNavigation } from './navigation';
import { initReveal } from './motion/reveal';
import { initFillText } from './motion/fill-text';
import { initCounters } from './motion/counters';
import { initMarquees } from './motion/marquee';

// Each enhancement owns its own DOM. A failed decoration must not disable navigation.
for (const initialize of [
  initNavigation,
  initReveal,
  initFillText,
  initCounters,
  initMarquees,
]) {
  try {
    initialize();
  } catch (error) {
    console.error(`Could not initialize ${initialize.name}.`, error);
  }
}
