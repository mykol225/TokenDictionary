interface Token {
  id: string
  name: string
  category: string
  type: string
  value: string
  description: string
  dictionaryId: string
  dictionaryName: string
  isOverridden: boolean
  source: string
  contextualValues: Record<string, string>
  reference: string | null
}

interface TokenPreviewProps {
  token: Token
}

export default function TokenPreview({ token }: TokenPreviewProps) {
  switch (token.category) {
    case "colors":
      return (
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md border" style={{ backgroundColor: token.value }} title={token.value}></div>
        </div>
      )
    case "typography":
      if (token.type === "fontFamily") {
        return (
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: token.value }}>Aa</span>
          </div>
        )
      } else if (token.type === "fontSize") {
        return (
          <div className="flex items-center gap-2">
            <span style={{ fontSize: "1rem" }}>Aa</span>
          </div>
        )
      }
      return <span className="text-muted-foreground">-</span>
    case "spacing":
      return (
        <div className="flex items-center gap-2">
          <div className="bg-primary" style={{ width: token.value, height: "0.5rem" }} title={token.value}></div>
        </div>
      )
    case "radius":
      return (
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 bg-primary" style={{ borderRadius: token.value }} title={token.value}></div>
        </div>
      )
    case "effects":
      if (token.type === "boxShadow") {
        return (
          <div
            className="h-6 w-12 bg-background border rounded-md"
            style={{ boxShadow: token.value }}
            title={token.value}
          ></div>
        )
      }
      return <span className="text-muted-foreground">-</span>
    case "icons":
      return (
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 flex items-center justify-center bg-muted rounded-md">
            <span className="text-xs">icon</span>
          </div>
        </div>
      )
    default:
      return <span className="text-muted-foreground">-</span>
  }
}
