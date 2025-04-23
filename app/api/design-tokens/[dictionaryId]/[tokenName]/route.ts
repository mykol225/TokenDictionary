import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { dictionaryId: string; tokenName: string } }) {
  // Check for authentication
  const authHeader = request.headers.get("authorization")
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Unauthorized", message: "Invalid or missing API key" }, { status: 401 })
  }

  // Get context from query parameters
  const searchParams = request.nextUrl.searchParams
  const context = searchParams.get("context")

  // This would normally fetch from a database
  // Mock token data
  const tokens = {
    "color.primary": {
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
    "color.secondary": {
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
  }

  const token = tokens[params.tokenName]

  if (!token) {
    return NextResponse.json(
      {
        error: "Not Found",
        message: `Token '${params.tokenName}' not found in dictionary '${params.dictionaryId}' or its parent dictionaries`,
      },
      { status: 404 },
    )
  }

  // If context is provided and token has a contextual value for that context, use it
  if (context && token.contextualValues[context]) {
    return NextResponse.json({
      ...token,
      value: token.contextualValues[context],
      appliedContext: context,
    })
  }

  return NextResponse.json(token)
}
