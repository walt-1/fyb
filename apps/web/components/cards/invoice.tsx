"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Button } from "@workspace/ui/components/button"
import { Separator } from "@workspace/ui/components/separator"

const items = [
  { name: "Pro Plan", qty: 1, price: 49.0 },
  { name: "Extra Seats (5)", qty: 5, price: 10.0 },
  { name: "Priority Support", qty: 1, price: 29.0 },
]

const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0)
const tax = subtotal * 0.08
const total = subtotal + tax

export function Invoice() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invoice #INV-2024-001</CardTitle>
        <CardDescription>Due March 15, 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {items.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-muted-foreground">
                {item.name} {item.qty > 1 && `x${item.qty}`}
              </span>
              <span className="font-medium tabular-nums">
                ${(item.qty * item.price).toFixed(2)}
              </span>
            </div>
          ))}
          <Separator className="my-2" />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tabular-nums">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax (8%)</span>
            <span className="tabular-nums">${tax.toFixed(2)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between text-sm font-semibold">
            <span>Total</span>
            <span className="tabular-nums">${total.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Download</Button>
        <Button>Pay Now</Button>
      </CardFooter>
    </Card>
  )
}
