"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartConfig, ChartContainer } from "@/components/ui/chart"
import { Faculty } from "@/lib/types"

interface FacultyWorkloadProps {
  facultyWorkload: {
      name: string;
      load: number;
      maxLoad: number;
  }[];
}

const chartConfig = {
  load: {
    label: "Current Load",
    color: "hsl(var(--primary))",
  },
  maxLoad: {
    label: "Max Load",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export default function FacultyWorkload({ facultyWorkload }: FacultyWorkloadProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Faculty Workload</CardTitle>
        <CardDescription>Current vs. Maximum weekly hours</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height={500}>
              <BarChart data={facultyWorkload} layout="vertical" margin={{ left: 10, right: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={80} />
                  <Tooltip 
                    cursor={{fill: 'hsl(var(--muted))'}}
                    contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}
                  />
                  <Legend />
                  <Bar dataKey="load" fill="hsl(var(--primary))" name="Current Load" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="maxLoad" fill="hsl(var(--accent))" name="Max Load" radius={[0, 4, 4, 0]} />
              </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
