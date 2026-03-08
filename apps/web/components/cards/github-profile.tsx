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
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Textarea } from "@workspace/ui/components/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"

export function GithubProfile() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Manage your profile information.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="shadcn" />
          <p className="text-xs text-muted-foreground">
            Your name may appear around GitHub where you contribute.
          </p>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="email">Public Email</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select email" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="m@shadcn.com">m@shadcn.com</SelectItem>
              <SelectItem value="m@gmail.com">m@gmail.com</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            placeholder="Tell us a little bit about yourself"
          />
          <p className="text-xs text-muted-foreground">
            You can @mention other users and organizations.
          </p>
        </div>
      </CardContent>
      <CardFooter>
        <Button>Save Profile</Button>
      </CardFooter>
    </Card>
  )
}
