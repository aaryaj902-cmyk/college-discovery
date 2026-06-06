import { NextRequest, NextResponse } from "next/server";
import { MOCK_COLLEGES } from "@/lib/data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q")?.toLowerCase() || "";
  const state = searchParams.get("state") || "";
  const type = searchParams.get("type") || "";
  const minFees = parseInt(searchParams.get("minFees") || "0");
  const maxFees = parseInt(searchParams.get("maxFees") || "9999999");
  const sort = searchParams.get("sort") || "rating";
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "6");

  let results = MOCK_COLLEGES.filter((c) => {
    const matchesQuery = !query ||
      c.name.toLowerCase().includes(query) ||
      c.location.toLowerCase().includes(query) ||
      c.affiliation.toLowerCase().includes(query);
    const matchesState = !state || c.state === state;
    const matchesType = !type || c.type === type;
    const matchesFees = c.fees >= minFees && c.fees <= maxFees;
    return matchesQuery && matchesState && matchesType && matchesFees;
  });

  if (sort === "rating") results.sort((a, b) => b.rating - a.rating);
  else if (sort === "fees_asc") results.sort((a, b) => a.fees - b.fees);
  else if (sort === "fees_desc") results.sort((a, b) => b.fees - a.fees);
  else if (sort === "name") results.sort((a, b) => a.name.localeCompare(b.name));

  const total = results.length;
  const paginated = results.slice((page - 1) * limit, page * limit);

  return NextResponse.json({ colleges: paginated, total, page, totalPages: Math.ceil(total / limit) });
}
