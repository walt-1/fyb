"use client"

import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"

export function AnomalyAlert() {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex h-40 flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm font-semibold">Get alerted for anomalies</p>
          <p className="max-w-[240px] text-xs text-muted-foreground">
            Automatically monitor your projects for anomalies and get notified.
          </p>
          <Button>Upgrade to Observability Plus</Button>
        </div>
      </CardContent>
    </Card>
  )
}
