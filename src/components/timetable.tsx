"use client";

import React, { useState } from 'react';
import type { Schedule, ScheduleEntry, Clash, Faculty, Course } from '@/lib/types';
import ScheduleCard from './schedule-card';
import { cn } from '@/lib/utils';
import SmartSubstitute from './smart-substitute';
import { nepBuckets } from '@/lib/data';

interface TimetableProps {
  days: string[];
  timeslots: string[];
  schedule: Schedule;
  faculty: Faculty[];
  courses: Course[];
  onDragStart: (e: React.DragEvent<HTMLDivElement>, item: ScheduleEntry) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>, day: string, timeslot: string) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, day: string, timeslot: string) => void;
  onDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
  draggedItem: ScheduleEntry | null;
  clash: Clash;
  findClash: (item: ScheduleEntry, day: string, timeslot: string, schedule: Schedule) => Clash;
  clearClash: () => void;
  onSubstitute: (courseId: string, newFacultyId: string, day: string, timeslot: string) => void;
}

const Timetable: React.FC<TimetableProps> = ({
  days,
  timeslots,
  schedule,
  faculty,
  courses,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  draggedItem,
  clash,
  onSubstitute,
}) => {
  const [substituteModalOpen, setSubstituteModalOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<ScheduleEntry | null>(null);

  const getCourseById = (id: string) => courses.find(c => c.id === id);
  const getFacultyById = (id: string) => faculty.find(f => f.id === id);

  const handleFindSubstitute = (entry: ScheduleEntry) => {
    setSelectedEntry(entry);
    setSubstituteModalOpen(true);
  };
  
  const getBucketType = (day: string, timeslot: string): string | null => {
      const key = `${day.slice(0,3)}-${timeslot.slice(0,5)}`;
      if (nepBuckets.minor_electives.includes(key)) return 'minor';
      if (nepBuckets.skill_enhancement.includes(key)) return 'skill';
      return null;
  };

  return (
    <div className="bg-card p-4 rounded-lg shadow-sm">
      <div className="grid grid-cols-[auto_repeat(5,1fr)] gap-1">
        <div />
        {days.map(day => (
          <div key={day} className="text-center font-bold text-muted-foreground p-2">{day}</div>
        ))}
        {timeslots.map(timeslot => (
          <React.Fragment key={timeslot}>
            <div className="p-2 text-sm font-semibold text-muted-foreground text-right pr-4">{timeslot}</div>
            {days.map(day => {
              const entriesInSlot = schedule.filter(s => s.day === day && s.timeslot === timeslot);
              const targetCellId = `${day}-${timeslot}`;
              const isDragOverTarget = draggedItem && draggedItem.day !== day && draggedItem.timeslot !== timeslot;
              const currentClash = clash.type !== 'none' && isDragOverTarget ? clash : { type: 'none', message: '' };

              const bucketType = getBucketType(day, timeslot);

              return (
                <div
                  key={day}
                  onDragOver={(e) => onDragOver(e, day, timeslot)}
                  onDrop={(e) => onDrop(e, day, timeslot)}
                  onDragLeave={clash.type !== 'none' ? undefined : undefined}
                  className={cn(
                    "h-36 border rounded-md p-1 flex flex-col gap-1 transition-colors duration-200 relative",
                    {
                      'bg-destructive/20 border-destructive': clash.type !== 'none' && draggedItem?.day === day && draggedItem?.timeslot === timeslot,
                      'bg-accent/10 border-accent': bucketType === 'minor',
                      'bg-primary/10 border-primary': bucketType === 'skill',
                      'bg-secondary/50': !bucketType
                    }
                  )}
                >
                  {bucketType && (
                    <div className={cn(
                      'absolute top-1 right-1 text-xs font-bold uppercase px-2 py-0.5 rounded-full',
                      {
                        'bg-accent/20 text-accent-foreground': bucketType === 'minor',
                        'bg-primary/20 text-primary': bucketType === 'skill'
                      }
                    )}>
                      {bucketType}
                    </div>
                  )}

                  {entriesInSlot.map(entry => {
                    const course = getCourseById(entry.courseId);
                    const facultyMember = getFacultyById(entry.facultyId);
                    if (!course || !facultyMember) return null;

                    return (
                      <ScheduleCard
                        key={entry.id}
                        entry={entry}
                        course={course}
                        faculty={facultyMember}
                        onDragStart={onDragStart}
                        onDragEnd={onDragEnd}
                        isDragging={draggedItem?.id === entry.id}
                        onFindSubstitute={handleFindSubstitute}
                      />
                    );
                  })}
                  {clash.type !== 'none' && draggedItem && draggedItem.day === day && draggedItem.timeslot === timeslot && (
                    <div className="text-destructive text-xs p-1">{clash.message}</div>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      {selectedEntry && (
        <SmartSubstitute
          isOpen={substituteModalOpen}
          onOpenChange={setSubstituteModalOpen}
          scheduleEntry={selectedEntry}
          course={getCourseById(selectedEntry.courseId)!}
          originalFaculty={getFacultyById(selectedEntry.facultyId)!}
          allFaculty={faculty}
          onConfirm={onSubstitute}
        />
      )}
    </div>
  );
};

export default Timetable;
