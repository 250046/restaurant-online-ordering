import { NextResponse } from "next/server";
import { appendOrder, readOrders } from "@/lib/orders-store";
import type { Order } from "@/lib/types";

export async function GET() {
  const orders = await readOrders();
  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  const body = await req.json();

  if (
    !body?.customer?.name ||
    !body?.customer?.phone ||
    !body?.customer?.address ||
    !Array.isArray(body.items) ||
    body.items.length === 0
  ) {
    return NextResponse.json({ error: "Invalid order" }, { status: 400 });
  }

  const order: Order = {
    id: `ORD-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    customer: {
      name: String(body.customer.name),
      phone: String(body.customer.phone),
      address: String(body.customer.address),
      notes: body.customer.notes ? String(body.customer.notes) : undefined,
    },
    items: body.items,
    total: typeof body.total === "number" ? body.total : 0,
  };

  await appendOrder(order);
  return NextResponse.json(order, { status: 201 });
}
