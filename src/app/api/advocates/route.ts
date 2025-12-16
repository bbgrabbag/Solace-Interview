import { NextRequest, NextResponse } from "next/server";
import db from "../../../db";
import { advocates } from "../../../db/schema";
import { asc, ilike, or, sql } from "drizzle-orm";

export async function GET(request: NextRequest,) {
  try {
    const searchParams = new URLSearchParams(request.nextUrl.searchParams);
    const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1;
    const limit = searchParams.get("limit") ? Number(searchParams.get("limit")) : 10;
    const searchTerm = searchParams.get("searchTerm") ? String(searchParams.get("searchTerm")?.trim().toLowerCase()) : "";

    // Uncomment this line to use a database
    const whereClause = searchTerm ? or(
      ilike(advocates.firstName, `%${searchTerm}%`),
      ilike(advocates.lastName, `%${searchTerm}%`),
      ilike(advocates.city, `%${searchTerm}%`),
      ilike(advocates.degree, `%${searchTerm}%`),

      sql`${advocates.yearsOfExperience}::text LIKE ${`%${searchTerm}%`}`,
      sql`${advocates.phoneNumber}::text LIKE ${`%${searchTerm}%`}`,

      sql`
        EXISTS (
          SELECT 1
          FROM jsonb_array_elements_text(
            CASE
              WHEN jsonb_typeof((${advocates.specialties} #>> '{}')::jsonb) = 'array'
                THEN (${advocates.specialties} #>> '{}')::jsonb
              ELSE '[]'::jsonb
            END
          ) AS specialty
          WHERE specialty ILIKE ${`%${searchTerm}%`}
        )
      `
    ) : undefined;
    const data = await db.select()
      .from(advocates)
      .where(whereClause)
      .limit(limit).offset((page - 1) * limit)
      .orderBy(asc(advocates.lastName))
      .catch((error) => {
        throw new Error("Failed to fetch advocates code: [AG001]");
      });

    const [{ total }] = await db
      .select({ total: sql<number>`count(*)` })
      .from(advocates)
      .where(whereClause);

    return NextResponse.json({ data, count: data.length, total }, { status: 200 });
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch advocates";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
