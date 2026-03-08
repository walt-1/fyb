"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"

export function NoTeamMembers() {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex h-48 flex-col items-center justify-center gap-3 rounded-md border border-dashed text-center">
          <div className="flex -space-x-3">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/maxleiter.png"
                alt="@maxleiter"
              />
              <AvatarFallback>ML</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </div>
          <div>
            <p className="text-sm font-medium">No Team Members</p>
            <p className="text-xs text-muted-foreground">
              Invite your team to collaborate on this project.
            </p>
          </div>
          <Button size="sm">Invite Members</Button>
        </div>
      </CardContent>
    </Card>
  )
}
