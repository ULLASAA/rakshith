import {createApp} from '@genkit-ai/next';

import '@/ai/flows/suggest-substitute-faculty';
import '@/ai/flows/generate-timetable';

export const {GET, POST} = createApp();
