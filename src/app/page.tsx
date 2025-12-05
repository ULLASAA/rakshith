"use client";

import DashboardLayout from "@/components/dashboard-layout";
import Timetable from "@/components/timetable";
import { useTimetable } from "@/lib/hooks/use-timetable";
import FacultyWorkload from "@/components/faculty-workload";

export default function Home() {
  const {
    schedule,
    days,
    timeslots,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
    draggedItem,
    clash,
    findClash,
    clearClash,
    handleSubstitute,
    faculty,
    courses,
    facultyWorkload,
    isGenerating,
    handleGenerateTimetable,
  } = useTimetable();

  return (
    <DashboardLayout
        isGenerating={isGenerating}
        onGenerateTimetable={handleGenerateTimetable}
    >
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Timetable</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="lg:col-span-5">
                 <Timetable
                    days={days}
                    timeslots={timeslots}
                    schedule={schedule}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver
                    }
                    onDrop={handleDrop}
                    onDragEnd={handleDragEnd}
                    draggedItem={draggedItem}
                    clash={clash}
                    findClash={findClash}
                    clearClash={clearClash}
                    onSubstitute={handleSubstitute}
                    faculty={faculty}
                    courses={courses}
                />
            </div>
             <div className="lg:col-span-2">
                <FacultyWorkload facultyWorkload={facultyWorkload} />
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
