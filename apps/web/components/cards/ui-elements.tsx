"use client"

import { useState } from "react"
import { Button } from "@workspace/ui/components/button"
import { Badge } from "@workspace/ui/components/badge"
import { Card, CardContent } from "@workspace/ui/components/card"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/radio-group"
import { Slider } from "@workspace/ui/components/slider"
import { Switch } from "@workspace/ui/components/switch"
import { Textarea } from "@workspace/ui/components/textarea"
import { Separator } from "@workspace/ui/components/separator"

export function UIElements() {
  const [sliderValue, setSliderValue] = useState([50])

  return (
    <Card className="w-full">
      <CardContent className="flex flex-col gap-4 pt-6">
        <div className="text-sm font-medium">UI Elements</div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Primary</Button>
          <Button size="sm" variant="secondary">
            Secondary
          </Button>
          <Button size="sm" variant="outline">
            Outline
          </Button>
          <Button size="sm" variant="ghost">
            Ghost
          </Button>
          <Button size="sm" variant="destructive">
            Destructive
          </Button>
        </div>

        <Separator />

        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>

        <Separator />

        {/* Input & Textarea */}
        <Input placeholder="Text input..." />
        <Textarea placeholder="Textarea..." className="min-h-[60px]" />

        <Separator />

        {/* Slider */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Volume</span>
            <span className="tabular-nums">{sliderValue[0]}%</span>
          </div>
          <Slider
            value={sliderValue}
            onValueChange={setSliderValue}
            max={100}
            step={1}
          />
        </div>

        <Separator />

        {/* Radio, Checkbox, Switch */}
        <div className="flex flex-col gap-3">
          <RadioGroup defaultValue="option-1" className="flex gap-4">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="option-1" id="r1" />
              <Label htmlFor="r1" className="text-sm">
                Option A
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="option-2" id="r2" />
              <Label htmlFor="r2" className="text-sm">
                Option B
              </Label>
            </div>
          </RadioGroup>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-demo" defaultChecked />
            <Label htmlFor="cb-demo" className="text-sm">
              Checkbox
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="sw-demo" />
            <Label htmlFor="sw-demo" className="text-sm">
              Toggle switch
            </Label>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
