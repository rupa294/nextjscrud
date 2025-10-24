// import { NextResponse } from "next/server";
// import { connectDB } from "../../../lib/mongodb";

// import Item from "../../../lib/models/itemSchema";
// // import item from "@/app/lib/models/itemSchema";
// import mongoose from "mongoose";

// export async function GET(req, { params }) {
//   await connectDB();
//   const { id } = params;

//   if (!mongoose.Types.ObjectId.isValid(id))
//     return NextResponse.json({ success: false, message: "Invalid ID" });

//   const item = await Item.findById(id);
//   return NextResponse.json({ success: true, data: item });
// }

// export async function PUT(req, { params }) {
//   await connectDB();
//   const { id } = params;
//   const body = await req.json();

//   const updated = await Item.findByIdAndUpdate(id, body, { new: true });
//   return NextResponse.json({ success: true, data: updated });
// }

// export async function DELETE(req, { params }) {
//   await connectDB();
//   const { id } = params;
//   await Item.findByIdAndDelete(id);
//   return NextResponse.json({ success: true, message: "Deleted successfully" });
// }


// import { NextResponse } from "next/server";
// import { connectDB } from "@/lib/connectDB";
// import Item from "@/lib/models/itemSchema";


// import { NextResponse } from "next/server";
// import { connectDB } from "../../../lib/mongodb";

// import Item from "../../../lib/models/itemSchema";
// // import item from "@/app/lib/models/itemSchema";
// import mongoose from "mongoose";

// export async function GET(req, {context }) {
//   await connectDB();
//    const params = await context.params;
//     const id = params.id;
//   const item = await Item.findById(id);
//   if (!item) return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });
//   return NextResponse.json({ success: true, data: item });
// }

// // export async function PUT(req, {context }) {
// //   await connectDB();
// //    const params = await context.params;
// //     const id = params.id;
// //   const body = await req.json();

// //   const updated = await Item.findByIdAndUpdate(id, body, { new: true });
// //   if (!updated) return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });

// //   return NextResponse.json({ success: true, data: updated });
// // }
// export async function PUT(req, { params }) {
//   await connectDB();
//   const { id } = params; // ✅ works
//   const body = await req.json();

//   const updated = await Item.findByIdAndUpdate(id, body, { new: true });
//   return NextResponse.json({ success: true, data: updated });
// }


// export async function DELETE(req, { context }) {
  
//   await connectDB();
//   const params = await context.params;
//     const id = params.id;
//   const deleted = await Item.findByIdAndDelete(id);
//   if (!deleted) return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });
//   return NextResponse.json({ success: true, data: deleted });
// }

import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Item from "../../../lib/models/itemSchema";

export async function GET(req, context) {
  await connectDB();
  const { id } = await context.params; // ✅ await here

  const item = await Item.findById(id);
  if (!item) {
    return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: item });
}

export async function PUT(req, context) {
  await connectDB();
  const { id } = await context.params; // ✅ await the params

  const body = await req.json();
  const updated = await Item.findByIdAndUpdate(id, body, { new: true });

  if (!updated) {
    return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: updated });
}

export async function DELETE(req, context) {
  await connectDB();
  const { id } = await context.params; // ✅ await the params

  const deleted = await Item.findByIdAndDelete(id);

  if (!deleted) {
    return NextResponse.json({ success: false, error: "Item not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: deleted });
}
