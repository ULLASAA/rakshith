import type { Course, Faculty, Room, Schedule, ScheduleEntry } from './types';

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
export const TIMESLOTS = ['09:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-13:00', '13:00-14:00', '14:00-15:00', '15:00-16:00', '16:00-17:00'];

export const facultyData: Faculty[] = [
    { id: 'prof_smith', name: 'Prof. Smith', expertise: ['AI', 'Machine Learning'], maxLoad: 10, unavailableSlots: ['Monday-12:00-13:00'] },
    { id: 'prof_jones', name: 'Prof. Jones', expertise: ['Algorithms', 'Data Structures'], maxLoad: 8, unavailableSlots: [] },
    { id: 'prof_davis', name: 'Prof. Davis', expertise: ['Web Development', 'HCI'], maxLoad: 9, unavailableSlots: ['Friday-16:00-17:00'] },
    { id: 'prof_miller', name: 'Prof. Miller', expertise: ['Databases', 'SQL'], maxLoad: 10, unavailableSlots: [] },
    { id: 'prof_wilson', name: 'Prof. Wilson', expertise: ['Networking', 'Cybersecurity'], maxLoad: 8, unavailableSlots: ['Wednesday-10:00-11:00'] },
    { id: 'prof_chen', name: 'Prof. Chen', expertise: ['AI', 'Robotics'], maxLoad: 9, unavailableSlots: [] },
];

export const coursesData: Course[] = [
    { id: 'c1', code: 'CS101', name: 'Intro to AI', type: 'major', credits: 4, sessionsPerWeek: 3, requiresLab: true, enrolledStudents: 60, facultyId: 'prof_smith' },
    { id: 'c2', code: 'CS202', name: 'Data Structures', type: 'major', credits: 4, sessionsPerWeek: 2, requiresLab: false, enrolledStudents: 50, facultyId: 'prof_jones' },
    { id: 'c3', code: 'IS301', name: 'Web Design', type: 'minor', credits: 3, sessionsPerWeek: 2, requiresLab: true, enrolledStudents: 70, facultyId: 'prof_davis' },
    { id: 'c4', code: 'SE404', name: 'Software Engineering', type: 'major', credits: 4, sessionsPerWeek: 3, requiresLab: false, enrolledStudents: 45, facultyId: 'prof_jones' },
    { id: 'c5', code: 'DB210', name: 'Database Systems', type: 'minor', credits: 3, sessionsPerWeek: 2, requiresLab: false, enrolledStudents: 80, facultyId: 'prof_miller' },
    { id: 'c6', code: 'SK101', name: 'Communication Skills', type: 'skill', credits: 2, sessionsPerWeek: 1, requiresLab: false, enrolledStudents: 100, facultyId: 'prof_davis' },
    { id: 'c7', code: 'CS303', name: 'Advanced AI', type: 'major', credits: 4, sessionsPerWeek: 2, requiresLab: true, enrolledStudents: 30, facultyId: 'prof_smith' },
    { id: 'c8', code: 'NT501', name: 'Network Security', type: 'major', credits: 3, sessionsPerWeek: 2, requiresLab: false, enrolledStudents: 40, facultyId: 'prof_wilson' },
];

export const roomsData: Room[] = [
    { id: 'r1', name: 'Room 101', capacity: 70, type: 'lecture' },
    { id: 'r2', name: 'Room 102', capacity: 50, type: 'lecture' },
    { id: 'r3', name: 'Lab A', capacity: 60, type: 'lab' },
    { id: 'r4', name: 'Room 201', capacity: 80, type: 'lecture' },
    { id: 'r5', name: 'Lab B', capacity: 40, type: 'lab' },
];

export const initialSchedule: Schedule = [
    { id: 'se1', courseId: 'c1', facultyId: 'prof_smith', roomId: 'r3', day: 'Monday', timeslot: '09:00-10:00' },
    { id: 'se2', courseId: 'c2', facultyId: 'prof_jones', roomId: 'r1', day: 'Monday', timeslot: '11:00-12:00' },
    { id: 'se3', courseId: 'c3', facultyId: 'prof_davis', roomId: 'r4', day: 'Monday', timeslot: '14:00-15:00' },
    { id: 'se4', courseId: 'c1', facultyId: 'prof_smith', roomId: 'r2', day: 'Tuesday', timeslot: '10:00-11:00' },
    { id: 'se5', courseId: 'c4', facultyId: 'prof_jones', roomId: 'r1', day: 'Tuesday', timeslot: '13:00-14:00' },
    { id: 'se6', courseId: 'c6', facultyId: 'prof_davis', roomId: 'r4', day: 'Friday', timeslot: '14:00-15:00' },
    { id: 'se7', courseId: 'c5', facultyId: 'prof_miller', roomId: 'r4', day: 'Wednesday', timeslot: '10:00-11:00' },
    { id: 'se8', courseId: 'c1', facultyId: 'prof_smith', roomId: 'r1', day: 'Wednesday', timeslot: '15:00-16:00' },
    { id: 'se9', courseId: 'c2', facultyId: 'prof_jones', roomId: 'r2', day: 'Thursday', timeslot: '09:00-10:00' },
    { id: 'se10', courseId: 'c7', facultyId: 'prof_smith', roomId: 'r5', day: 'Thursday', timeslot: '11:00-12:00' },
    { id: 'se11', courseId: 'c8', facultyId: 'prof_wilson', roomId: 'r2', day: 'Thursday', timeslot: '14:00-15:00' },
];

export const nepBuckets = {
    minor_electives: ["Wednesday-10:00-11:00"], 
    skill_enhancement: ["Friday-14:00-15:00"]
};
