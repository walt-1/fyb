"use client"

import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Label } from "@workspace/ui/components/label"

export function ContributionsActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contributions &amp; Activity</CardTitle>
        <CardDescription>
          Manage your contributions and activity visibility.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-start gap-3">
          <Checkbox id="activity-private" />
          <div className="grid gap-1">
            <Label htmlFor="activity-private" className="text-sm font-medium">
              Make profile private and hide activity
            </Label>
            <p className="text-xs text-muted-foreground">
              Enabling this will hide your contributions and activity from your
              profile and from social features like followers, stars, feeds,
              leaderboards and releases.
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button>Save Changes</Button>
      </CardFooter>
    </Card>
  )
}
