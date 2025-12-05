"use client";

import React from 'react';
import type { ScheduleEntry, Course, Faculty } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserCheck, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ScheduleCardProps {
  entry: ScheduleEntry;
  course: Course;
  faculty: Faculty;
  isDragging: boolean;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, item: ScheduleEntry) => void;
  onDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
  onFindSubstitute: (entry: ScheduleEntry) => void;
}

const ScheduleCard: React.FC<ScheduleCardProps> = ({
  entry,
  course,
  faculty,
  isDragging,
  onDragStart,
  onDragEnd,
  onFindSubstitute
}) => {
  const facultyImage = PlaceHolderImages.find(img => img.id === faculty.id);

  const getCourseTypeColor = (type: Course['type']) => {
    switch (type) {
      case 'major': return 'bg-blue-500';
      case 'minor': return 'bg-accent';
      case 'skill': return 'bg-primary';
    }
  };

  return (
    <Card
      draggable
      onDragStart={(e) => onDragStart(e as unknown as React.DragEvent<HTMLDivElement>, entry)}
      onDragEnd={onDragEnd}
      className={cn(
        'cursor-grab transition-all duration-200 hover:shadow-lg hover:-translate-y-1 relative group',
        isDragging ? 'opacity-50 scale-95 shadow-2xl' : 'opacity-100'
      )}
    >
        <div className={cn("absolute top-0 left-0 h-full w-1 rounded-l-md", getCourseTypeColor(course.type))}></div>
      <CardContent className="p-2 pl-3">
        <div className="flex items-start gap-2">
            <div className="flex-grow">
                <p className="font-bold text-sm leading-tight truncate">{course.name}</p>
                <p className="text-xs text-muted-foreground truncate">{course.code}</p>
                 <div className="flex items-center gap-1 mt-2">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src={facultyImage?.imageUrl} alt={faculty.name} />
                      <AvatarFallback>{faculty.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">{faculty.name}</span>
                </div>
            </div>
            <Button
                variant="ghost"
                size="icon"
                className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => onFindSubstitute(entry)}
                aria-label="Find Substitute"
            >
                <UserCheck className="h-4 w-4 text-accent" />
            </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScheduleCard;
