"use client";

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, BrainCircuit, Check, X } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { suggestSubstituteFaculty, SuggestSubstituteFacultyOutput } from '@/ai/flows/suggest-substitute-faculty';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ScheduleEntry, Course, Faculty } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface SmartSubstituteProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  scheduleEntry: ScheduleEntry;
  course: Course;
  originalFaculty: Faculty;
  allFaculty: Faculty[];
  onConfirm: (courseId: string, newFacultyId: string, day: string, timeslot: string) => void;
}

const SmartSubstitute: React.FC<SmartSubstituteProps> = ({
  isOpen,
  onOpenChange,
  scheduleEntry,
  course,
  originalFaculty,
  allFaculty,
  onConfirm,
}) => {
  const [suggestion, setSuggestion] = useState<SuggestSubstituteFacultyOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      const findSubstitute = async () => {
        setIsLoading(true);
        setSuggestion(null);
        try {
          const result = await suggestSubstituteFaculty({
            courseCode: course.code,
            originalFacultyId: originalFaculty.id,
            timeslot: `${scheduleEntry.day}-${scheduleEntry.timeslot}`,
          });
          setSuggestion(result);
        } catch (error) {
          console.error('Error finding substitute:', error);
          setSuggestion({ suggestedFacultyId: '', reason: 'An error occurred while fetching suggestions.' });
        } finally {
          setIsLoading(false);
        }
      };
      findSubstitute();
    }
  }, [isOpen, course.code, originalFaculty.id, scheduleEntry.day, scheduleEntry.timeslot]);

  const suggestedFaculty = allFaculty.find(f => f.id === suggestion?.suggestedFacultyId);

  const handleConfirm = () => {
    if (suggestedFaculty) {
        onConfirm(course.id, suggestedFaculty.id, scheduleEntry.day, scheduleEntry.timeslot);
        toast({
            title: "Substitution Successful",
            description: `${suggestedFaculty.name} will now teach ${course.name} for this slot.`,
        });
        onOpenChange(false);
    }
  };

  const getFacultyImage = (facultyId: string) => {
    return PlaceHolderImages.find(img => img.id === facultyId)?.imageUrl;
  };

  const FacultyCard = ({ faculty, title }: { faculty: Faculty; title: string }) => (
    <Card className="flex-1">
      <CardContent className="p-4">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <div className="flex items-center gap-3 mt-2">
          <Avatar>
            <AvatarImage src={getFacultyImage(faculty.id)} alt={faculty.name} />
            <AvatarFallback>{faculty.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{faculty.name}</p>
            <p className="text-xs text-muted-foreground">{faculty.expertise.join(', ')}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
  
  const SkeletonCard = ({title}: {title: string}) => (
    <Card className="flex-1">
        <CardContent className="p-4">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-center gap-3 mt-2">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-3 w-[150px]" />
                </div>
            </div>
        </CardContent>
    </Card>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[650px]">
        <DialogHeader>
          <DialogTitle>Smart Faculty Substitution</DialogTitle>
          <DialogDescription>
            AI-powered suggestion for substituting {originalFaculty.name} for {course.name}.
          </DialogDescription>
        </DialogHeader>

        <div className="my-4">
          <div className="flex items-center justify-center gap-4">
            <FacultyCard faculty={originalFaculty} title="Original Faculty" />
            <ArrowRight className="h-6 w-6 text-muted-foreground shrink-0" />
            {isLoading ? (
                <SkeletonCard title="Suggested Substitute" />
            ) : suggestedFaculty ? (
                <FacultyCard faculty={suggestedFaculty} title="Suggested Substitute" />
            ) : (
                <Card className="flex-1 border-dashed">
                    <CardContent className="p-4 text-center">
                        <p className="text-sm font-medium text-muted-foreground">No Substitute Found</p>
                        <p className="text-sm text-muted-foreground mt-2">{suggestion?.reason || "Could not find a suitable replacement."}</p>
                    </CardContent>
                </Card>
            )}
          </div>
          {suggestion?.reason && !isLoading && (
            <Alert className="mt-4 bg-accent/10 border-accent/50 text-accent-foreground">
                <BrainCircuit className="h-4 w-4 text-accent" />
                <AlertTitle>AI Rationale</AlertTitle>
                <AlertDescription>{suggestion.reason}</AlertDescription>
            </Alert>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            <X className="mr-2 h-4 w-4" /> Cancel
          </Button>
          <Button onClick={handleConfirm} disabled={!suggestedFaculty || isLoading}>
            <Check className="mr-2 h-4 w-4" /> Confirm Substitution
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SmartSubstitute;
