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
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"

export function ShippingAddress() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shipping Address</CardTitle>
        <CardDescription>Enter your delivery details.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="street">Street Address</Label>
          <Input id="street" placeholder="123 Main St" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="apt">Apt / Suite</Label>
          <Input id="apt" placeholder="Apt 4B" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="city">City</Label>
            <Input id="city" placeholder="San Francisco" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="state">State</Label>
            <Input id="state" placeholder="CA" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="zip">Zip Code</Label>
            <Input id="zip" placeholder="94102" />
          </div>
          <div className="grid gap-1.5">
            <Label>Country</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="us">United States</SelectItem>
                <SelectItem value="ca">Canada</SelectItem>
                <SelectItem value="uk">United Kingdom</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="save-address" />
          <Label htmlFor="save-address" className="text-sm">
            Save as default address
          </Label>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Save Address</Button>
      </CardFooter>
    </Card>
  )
}
