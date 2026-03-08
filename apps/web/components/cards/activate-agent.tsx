"use client"

import { Alert, AlertDescription } from "@workspace/ui/components/alert"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

const features = [
  {
    id: "code-reviews",
    text: "Code reviews with full codebase context to catch hard-to-find bugs.",
  },
  {
    id: "code-suggestions",
    text: "Code suggestions validated in sandboxes before you merge.",
  },
  {
    id: "root-cause",
    text: "Root-cause analysis for production issues with deployment context.",
    badge: "Requires Observability Plus",
  },
]

export function ActivateAgent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ship faster &amp; safer with Agent</CardTitle>
        <CardDescription>
          Your use is subject to our Public Beta Agreement and AI Product Terms.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          {features.map((feature) => (
            <div key={feature.id} className="flex gap-2.5 text-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="mt-0.5 shrink-0 text-primary"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span className="text-muted-foreground">
                {feature.text}{" "}
                {feature.badge && (
                  <Badge variant="secondary" className="ml-1">
                    {feature.badge}
                  </Badge>
                )}
              </span>
            </div>
          ))}
        </div>
        <Alert>
          <AlertDescription>
            Pro teams get $100 in trial credit for 2 weeks after activation.
          </AlertDescription>
        </Alert>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Enable with $100 credits</Button>
      </CardFooter>
    </Card>
  )
}
