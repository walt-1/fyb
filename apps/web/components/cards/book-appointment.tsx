"use client"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Label } from "@workspace/ui/components/label"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/toggle-group"

const times = ["9:00 AM", "10:30 AM", "11:00 AM", "1:30 PM"]

export function BookAppointment() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Book Appointment</CardTitle>
        <CardDescription>Dr. Sarah Chen &middot; Cardiology</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid gap-1.5">
          <Label>Available on March 18, 2026</Label>
          <ToggleGroup
            type="single"
            defaultValue="slot-0"
            className="flex-wrap justify-start"
          >
            {times.map((time, index) => (
              <ToggleGroupItem
                key={time}
                value={`slot-${index}`}
                variant="outline"
              >
                {time}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <Alert>
          <AlertTitle>New patient?</AlertTitle>
          <AlertDescription>Please arrive 15 minutes early.</AlertDescription>
        </Alert>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Book Appointment</Button>
      </CardFooter>
    </Card>
  )
}
