"use client"

import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import { Input } from "@workspace/ui/components/input"

export function NotFound() {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex h-60 flex-col items-center justify-center gap-4 text-center">
          <div>
            <p className="text-lg font-semibold">404 - Not Found</p>
            <p className="text-sm text-muted-foreground">
              The page you&apos;re looking for doesn&apos;t exist. Try searching
              below.
            </p>
          </div>
          <Input
            placeholder="Try searching for pages..."
            className="max-w-[240px]"
          />
          <Button variant="link">Go to homepage</Button>
        </div>
      </CardContent>
    </Card>
  )
}
