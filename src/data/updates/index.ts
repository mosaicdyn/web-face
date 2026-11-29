import source from './updates.json';
import { parseUpdates } from '../../lib/content/updates';

/** Local reviewed summaries, not a live external ingestion pipeline. */
export const updates = parseUpdates(source);
