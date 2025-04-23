import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { dictionaryId: string } }) {
  // Check for authentication
  const authHeader = request.headers.get("authorization")
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Unauthorized", message: "Invalid or missing API key" }, { status: 401 })
  }

  // Get query parameters
  const searchParams = request.nextUrl.searchParams
  const context = searchParams.get("context")
  const category = searchParams.get("category")

  // This would normally fetch from a database
  const dictionary = {
    id: params.dictionaryId,
    name: params.dictionaryId === "global-brand" ? "Global Brand" : "Product A",
    type: params.dictionaryId === "global-brand" ? "parent" : "sub",
    parentId: params.dictionaryId === "global-brand" ? null : "global-brand",
  }

  // Mock tokens data
  const tokens = [
    {
      name: "color.primary",
      category: "color",
      type: "color",
      value: "#0070f3",
      description: "Primary brand color",
      source: params.dictionaryId === "product-a" ? "product-a" : "global-brand",
      isOverridden: params.dictionaryId === "product-a",
      contextualValues: {
        "theme:dark": "#3291ff",
      },
    },
    {
      name: "color.secondary",
      category: "color",
      type: "color",
      value: "#7928ca",
      description: "Secondary brand color",
      source: "global-brand",
      isOverridden: false,
      contextualValues: {
        "theme:dark": "#9e55d9",
      },
    },
    // More tokens would be here
  ]

  // Filter by category if specified
  const filteredTokens = category ? tokens.filter((token) => token.category === category) : tokens

  return NextResponse.json({
    dictionary,
    tokens: filteredTokens,
  })
}
