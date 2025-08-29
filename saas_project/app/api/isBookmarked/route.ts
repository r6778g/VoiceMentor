import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server"; 
import { createSupabaseClient } from "@/lib/supabase"; 

export async function POST(req: Request) {
  try {
    const { companionId } = await req.json();
    const { userId } = await auth(); 

    if (!userId) {
      return NextResponse.json({ bookmarked: false }, { status: 401 });
    }

    const supabase = createSupabaseClient();

    const { data, error } = await supabase
      .from("bookmarks")
      .select("id")
      .eq("companions_id", companionId)
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.error("Supabase error:", error.message);
      return NextResponse.json({ bookmarked: false }, { status: 500 });
    }

    return NextResponse.json({ bookmarked: !!data });
  } catch (error) {
    console.error("Bookmark check failed:", error);
    return NextResponse.json({ bookmarked: false }, { status: 500 });
  }
}
