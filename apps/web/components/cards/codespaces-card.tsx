"use client"

import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs"

export function CodespacesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Clone Repository</CardTitle>
        <CardDescription>shadcn/ui &middot; main</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="https">
          <TabsList className="w-full">
            <TabsTrigger value="https" className="flex-1">
              HTTPS
            </TabsTrigger>
            <TabsTrigger value="ssh" className="flex-1">
              SSH
            </TabsTrigger>
            <TabsTrigger value="cli" className="flex-1">
              CLI
            </TabsTrigger>
          </TabsList>
          <TabsContent value="https" className="mt-3">
            <div className="grid gap-1.5">
              <Label className="sr-only">Clone URL</Label>
              <div className="flex gap-2">
                <Input
                  readOnly
                  value="https://github.com/shadcn/ui.git"
                  className="flex-1 font-mono text-xs"
                />
                <Button variant="outline" size="sm">
                  Copy
                </Button>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="ssh" className="mt-3">
            <div className="flex gap-2">
              <Input
                readOnly
                value="git@github.com:shadcn/ui.git"
                className="flex-1 font-mono text-xs"
              />
              <Button variant="outline" size="sm">
                Copy
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="cli" className="mt-3">
            <div className="flex gap-2">
              <Input
                readOnly
                value="gh repo clone shadcn/ui"
                className="flex-1 font-mono text-xs"
              />
              <Button variant="outline" size="sm">
                Copy
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
