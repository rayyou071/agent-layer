import { NextResponse } from "next/server";
import { loadSampleDocuments } from "@/lib/documents/loadSampleDocs";

export async function GET() {
  try {
    const documents = loadSampleDocuments();

    return NextResponse.json({
      documents,
    });
  } catch (error) {
    console.error("Failed to load sample documents:", error);

    return NextResponse.json(
      {
        error: "Failed to load sample documents.",
      },
      { status: 500 }
    );
  }
}