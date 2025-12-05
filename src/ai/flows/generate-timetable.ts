'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a university timetable.
 *
 * - generateTimetable - A function that creates a full, clash-free timetable schedule.
 * - GenerateTimetableInput - The input type for the generateTimetable function.
 * - GenerateTimetableOutput - The return type for the generateTimetable function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { coursesData, facultyData, roomsData, DAYS, TIMESLOTS } from '@/lib/data';

// Define schemas for the data structures
const CourseSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  type: z.enum(['major', 'minor', 'skill']),
  credits: z.number(),
  sessionsPerWeek: z.number(),
  requiresLab: z.boolean(),
  enrolledStudents: z.number(),
  facultyId: z.string(),
});

const FacultySchema = z.object({
  id: z.string(),
  name: z.string(),
  expertise: z.array(z.string()),
  maxLoad: z.number(),
  unavailableSlots: z.array(z.string()),
});

const RoomSchema = z.object({
  id: z.string(),
  name: z.string(),
  capacity: z.number(),
  type: z.enum(['lab', 'lecture']),
});

const GenerateTimetableInputSchema = z.object({
  courses: z.array(CourseSchema),
  faculty: z.array(FacultySchema),
  rooms: z.array(RoomSchema),
  days: z.array(z.string()),
  timeslots: z.array(z.string()),
});
export type GenerateTimetableInput = z.infer<typeof GenerateTimetableInputSchema>;

const ScheduleEntrySchema = z.object({
  id: z.string().describe("A unique ID for the schedule entry, e.g., 'se1', 'se2'."),
  courseId: z.string(),
  facultyId: z.string(),
  roomId: z.string(),
  day: z.string(),
  timeslot: z.string(),
});

const GenerateTimetableOutputSchema = z.object({
  schedule: z.array(ScheduleEntrySchema).describe("The generated timetable schedule."),
});
export type GenerateTimetableOutput = z.infer<typeof GenerateTimetableOutputSchema>;


export async function generateTimetable(): Promise<GenerateTimetableOutput> {
  const input: GenerateTimetableInput = {
      courses: coursesData,
      faculty: facultyData,
      rooms: roomsData,
      days: DAYS,
      timeslots: TIMESLOTS,
  }
  return generateTimetableFlow(input);
}


const prompt = ai.definePrompt({
    name: 'generateTimetablePrompt',
    input: { schema: GenerateTimetableInputSchema },
    output: { schema: GenerateTimetableOutputSchema },
    prompt: `You are an expert AI assistant tasked with creating a university timetable.
    Generate a complete, clash-free weekly schedule based on the provided data.

    **Constraints to follow:**
    1.  **No Clashes:** A faculty member or a room cannot be in two places at once.
    2.  **Room Capacity:** The number of enrolled students must not exceed the room's capacity.
    3.  **Room Type:** Courses requiring a lab must be assigned to a 'lab' type room. Other courses should be in 'lecture' rooms.
    4.  **Faculty Expertise:** Assign faculty to courses that match their expertise.
    5.  **Faculty Availability:** Do not schedule a faculty member during their 'unavailableSlots'. The format is 'Day-HH:MM-HH:MM'.
    6.  **Faculty Workload:** Do not assign more hours to a faculty member than their 'maxLoad'. Each session is 1 hour.
    7.  **Course Sessions:** Schedule each course for the number of sessions specified in 'sessionsPerWeek'. Each scheduled entry is one session.
    8.  **Unique IDs:** Each entry in the final schedule must have a unique 'id' (e.g., "se1", "se2", ...).

    **Input Data:**

    **Courses:**
    \`\`\`json
    {{{json courses}}}
    \`\`\`

    **Faculty:**
    \`\`\`json
    {{{json faculty}}}
    \`\`\`

    **Rooms:**
    \`\`\`json
    {{{json rooms}}}
    \`\`\`

    **Available Days:** {{days}}
    **Available Timeslots:** {{timeslots}}

    Please generate the full schedule in the required JSON format.
    `,
});

const generateTimetableFlow = ai.defineFlow(
  {
    name: 'generateTimetableFlow',
    inputSchema: GenerateTimetableInputSchema,
    outputSchema: GenerateTimetableOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
