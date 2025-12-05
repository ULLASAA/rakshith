export interface Course {
    id: string;
    code: string;
    name: string;
    type: 'major' | 'minor' | 'skill';
    credits: number;
    sessionsPerWeek: number;
    requiresLab: boolean;
    enrolledStudents: number;
    facultyId: string;
}

export interface Faculty {
    id: string;
    name: string;
    expertise: string[];
    maxLoad: number;
    unavailableSlots: string[];
}

export interface Room {
    id: string;
    name: string;
    capacity: number;
    type: 'lab' | 'lecture';
}

export interface ScheduleEntry {
    id: string;
    courseId: string;
    facultyId: string;
    roomId: string;
    day: string;
    timeslot: string;
}

export type Schedule = ScheduleEntry[];

export interface Clash {
    type: 'faculty' | 'room' | 'student' | 'none';
    message: string;
}
