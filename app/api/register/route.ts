import { NextRequest, NextResponse } from "next/server";
import { ReptrackAPI } from "@/services/api";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const apiClient = new ReptrackAPI();
  const response = await apiClient.request("/users", {
    method: "POST",
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));
  return NextResponse.json(data, { status: response.status });
}
