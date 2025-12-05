"use client";

import { useState, useCallback, useMemo } from "react";
import {
  initialSchedule,
  coursesData,
  facultyData,
  roomsData,
  DAYS,
  TIMESLOTS,
} from "@/lib/data";
import type { Schedule, ScheduleEntry, Clash } from "@/lib/types";
import { generateTimetable } from "@/ai/flows/generate-timetable";
import { useToast } from "@/hooks/use-toast";

export function useTimetable() {
  const [schedule, setSchedule] = useState<Schedule>(initialSchedule);
  const [draggedItem, setDraggedItem] = useState<ScheduleEntry | null>(null);
  const [clash, setClash] = useState<Clash>({ type: "none", message: "" });
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const facultyWorkload = useMemo(() => {
    return facultyData.map(faculty => {
        const load = schedule.reduce((acc, entry) => {
            if (entry.facultyId === faculty.id) {
                return acc + 1; 
            }
            return acc;
        }, 0);
        return {
            name: faculty.name,
            load,
            maxLoad: faculty.maxLoad
        };
    });
  }, [schedule]);


  const findClash = useCallback((
    item: ScheduleEntry,
    targetDay: string,
    targetTimeslot: string,
    currentSchedule: Schedule
  ): Clash => {
    const targetCellId = `${targetDay}-${targetTimeslot}`;

    for (const entry of currentSchedule) {
      if (entry.id === item.id) continue;

      const entryCellId = `${entry.day}-${entry.timeslot}`;
      if (entryCellId === targetCellId) {
        if (entry.facultyId === item.facultyId) {
          return {
            type: "faculty",
            message: `Faculty Clash: ${
              facultyData.find(f => f.id === item.facultyId)?.name
            } is already teaching.`,
          };
        }
        if (entry.roomId === item.roomId) {
          return {
            type: "room",
            message: `Room Clash: ${
              roomsData.find(r => r.id === item.roomId)?.name
            } is already booked.`,
          };
        }
      }
    }

    const faculty = facultyData.find(f => f.id === item.facultyId);
    if (faculty?.unavailableSlots.includes(targetCellId)) {
        return {
            type: 'faculty',
            message: `Faculty ${faculty.name} is unavailable at this time.`
        };
    }

    return { type: "none", message: "" };
  }, []);

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    item: ScheduleEntry
  ) => {
    setDraggedItem(item);
    const img = new Image();
    img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    e.dataTransfer.setDragImage(img, 0, 0);

    setTimeout(() => {
        (e.target as HTMLDivElement).style.opacity = '0.5';
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    (e.target as HTMLDivElement).style.opacity = '1';
    setDraggedItem(null);
    clearClash();
  };

  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    day: string,
    timeslot: string
  ) => {
    e.preventDefault();
    if (draggedItem) {
      const detectedClash = findClash(draggedItem, day, timeslot, schedule);
      setClash(detectedClash);
    }
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    day: string,
    timeslot: string
  ) => {
    e.preventDefault();
    if (draggedItem) {
      const detectedClash = findClash(draggedItem, day, timeslot, schedule);
      if (detectedClash.type === 'none') {
        setSchedule((prevSchedule) =>
          prevSchedule.map((item) =>
            item.id === draggedItem.id ? { ...item, day, timeslot } : item
          )
        );
      }
    }
    clearClash();
  };
  
  const clearClash = () => {
    setClash({ type: "none", message: "" });
  };

  const handleSubstitute = useCallback((courseId: string, newFacultyId: string, day: string, timeslot: string) => {
    setSchedule(prev => prev.map(entry => {
        if (entry.courseId === courseId && entry.day === day && entry.timeslot === timeslot) {
            return { ...entry, facultyId: newFacultyId };
        }
        return entry;
    }));
  }, []);
  
  const handleGenerateTimetable = useCallback(async () => {
    setIsGenerating(true);
    toast({
        title: 'Generating Timetable...',
        description: 'The AI is working on creating a new schedule. Please wait.',
    });
    try {
        const result = await generateTimetable();
        if (result.schedule) {
            setSchedule(result.schedule);
            toast({
                title: 'Timetable Generated Successfully!',
                description: 'The new timetable has been loaded.',
            });
        } else {
            throw new Error("AI did not return a schedule.");
        }
    } catch (error) {
        console.error("Error generating timetable:", error);
        toast({
            variant: "destructive",
            title: 'Error Generating Timetable',
            description: 'There was an issue creating the schedule. Please try again.',
        });
    } finally {
        setIsGenerating(false);
    }
  }, [toast]);

  return {
    schedule,
    faculty: facultyData,
    courses: coursesData,
    days: DAYS,
    timeslots: TIMESLOTS,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
    draggedItem,
    clash,
    findClash,
    clearClash,
    handleSubstitute,
    facultyWorkload,
    isGenerating,
    handleGenerateTimetable,
  };
}
