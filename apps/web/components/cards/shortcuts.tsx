import { Card, CardContent } from "@workspace/ui/components/card"
import { Separator } from "@workspace/ui/components/separator"

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-5 items-center rounded border bg-muted px-1.5 font-mono text-[0.65rem] font-medium text-muted-foreground">
      {children}
    </kbd>
  )
}

const shortcuts = [
  { label: "Search", keys: ["Cmd", "K"] },
  { label: "Quick Actions", keys: ["Cmd", "J"] },
  { label: "New File", keys: ["Cmd", "N"] },
  { label: "Save", keys: ["Cmd", "S"] },
  { label: "Toggle Sidebar", keys: ["Cmd", "B"] },
]

export function Shortcuts() {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col gap-3">
          <div className="text-sm font-medium">Shortcuts</div>
          <div className="flex flex-col gap-2">
            {shortcuts.map((shortcut, i) => (
              <div key={shortcut.label}>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{shortcut.label}</span>
                  <div className="flex gap-1">
                    {shortcut.keys.map((key) => (
                      <Kbd key={key}>{key}</Kbd>
                    ))}
                  </div>
                </div>
                {i < shortcuts.length - 1 && <Separator className="mt-2" />}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
