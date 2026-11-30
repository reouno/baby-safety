import type { Topic } from '../types';
import { accidents } from './accidents';
import { allergy } from './allergy';
import { carseat } from './carseat';
import { checkups } from './checkups';
import { choking } from './choking';
import { crying } from './crying';
import { daycare } from './daycare';
import { drowning } from './drowning';
import { screen } from './screen';
import { sleep } from './sleep';
import { sleepDaycare } from './sleep-daycare';
import { vaccines } from './vaccines';

export const topics: Topic[] = [sleep, sleepDaycare, accidents, choking, drowning, carseat, vaccines, crying, screen, checkups, daycare, allergy].sort(
  (a, b) => a.order - b.order,
);

const slugs = new Set<string>();
for (const t of topics) {
  if (slugs.has(t.slug)) throw new Error(`slug が重複: ${t.slug}`);
  slugs.add(t.slug);
}
