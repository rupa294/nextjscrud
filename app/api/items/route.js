import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";


import Item from "../../lib/models/itemSchema";

export async function GET() {
  await connectDB();
  const items = await Item.find();
  return NextResponse.json({ success: true, data: items });
}

export async function POST(request) {
  await connectDB();
  const body = await request.json();
  const newItem = await Item.create(body);
  return NextResponse.json({ success: true, data: newItem });
}
