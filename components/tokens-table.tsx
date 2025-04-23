"use client"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Copy, Edit, MoreHorizontal, Trash } from "lucide-react"
import TokenPreview from "@/components/token-preview"
import EditableTokenRow from "@/components/editable-token-row"
import { toast } from "@/components/ui/use-toast"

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

interface TokensTableProps {
  category: string
  dictionaryId?: string
  showDictionary?: boolean
}

export default function TokensTable({ category, dictionaryId, showDictionary = false }: TokensTableProps) {
  const [editingTokenId, setEditingTokenId] = useState<string | null>(null)
  const [tokens, setTokens] = useState<Token[]>([
    {
      id: "1",
      name: "color.primary",
      category: "colors",
      type: "color",
      value: "#0070f3",
      description: "Primary brand color",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {
        "theme:dark": "#3291ff",
      },
      reference: null,
    },
    {
      id: "2",
      name: "color.secondary",
      category: "colors",
      type: "color",
      value: "#7928ca",
      description: "Secondary brand color",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {
        "theme:dark": "#9e55d9",
      },
      reference: null,
    },
    {
      id: "3",
      name: "color.background",
      category: "colors",
      type: "color",
      value: "#ffffff",
      description: "Background color",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {
        "theme:dark": "#111111",
      },
      reference: null,
    },
    {
      id: "4",
      name: "color.text",
      category: "colors",
      type: "color",
      value: "#111111",
      description: "Text color",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {
        "theme:dark": "#ffffff",
      },
      reference: null,
    },
    {
      id: "5",
      name: "typography.heading.fontFamily",
      category: "typography",
      type: "fontFamily",
      value: "Inter, sans-serif",
      description: "Font family for headings",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {},
      reference: null,
    },
    {
      id: "6",
      name: "typography.heading.fontSize.h1",
      category: "typography",
      type: "fontSize",
      value: "2.5rem",
      description: "Font size for h1 headings",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {
        "formFactor:mobile": "2rem",
      },
      reference: null,
    },
    {
      id: "7",
      name: "spacing.4",
      category: "spacing",
      type: "spacing",
      value: "1rem",
      description: "Standard spacing unit (4)",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {},
      reference: null,
    },
    {
      id: "8",
      name: "spacing.8",
      category: "spacing",
      type: "spacing",
      value: "2rem",
      description: "Standard spacing unit (8)",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {},
      reference: null,
    },
    {
      id: "9",
      name: "radius.button",
      category: "radius",
      type: "borderRadius",
      value: "0.375rem",
      description: "Border radius for buttons",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {},
      reference: null,
    },
    {
      id: "10",
      name: "radius.card",
      category: "radius",
      type: "borderRadius",
      value: "0.5rem",
      description: "Border radius for cards",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {},
      reference: null,
    },
    {
      id: "11",
      name: "effect.shadow.small",
      category: "effects",
      type: "boxShadow",
      value: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      description: "Small shadow effect",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {},
      reference: null,
    },
    {
      id: "12",
      name: "effect.shadow.medium",
      category: "effects",
      type: "boxShadow",
      value: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      description: "Medium shadow effect",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {},
      reference: null,
    },
    {
      id: "13",
      name: "icon.chevron-right",
      category: "icons",
      type: "icon",
      value: "/icons/chevron-right.svg",
      description: "Chevron right icon",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {},
      reference: null,
    },
    {
      id: "14",
      name: "icon.check",
      category: "icons",
      type: "icon",
      value: "/icons/check.svg",
      description: "Check icon",
      dictionaryId: dictionaryId || "global-brand",
      dictionaryName: "Global Brand",
      isOverridden: false,
      source: "global-brand",
      contextualValues: {},
      reference: null,
    },
  ])

  // Filter tokens by category if needed
  const filteredTokens = category === "all" ? tokens : tokens.filter((token) => token.category === category)

  const handleEditToken = (tokenId: string) => {
    setEditingTokenId(tokenId)
  }

  const handleSaveToken = (updatedToken: Token) => {
    setTokens((prevTokens) => prevTokens.map((token) => (token.id === updatedToken.id ? { ...updatedToken } : token)))
    setEditingTokenId(null)
    toast({
      title: "Token updated",
      description: `${updatedToken.name} has been updated successfully.`,
    })
  }

  const handleCancelEdit = () => {
    setEditingTokenId(null)
  }

  const handleCopyValue = (value: string) => {
    navigator.clipboard.writeText(value)
    toast({
      title: "Copied to clipboard",
      description: `Value "${value}" has been copied to clipboard.`,
    })
  }

  return (
    <div className="rounded-md border">
      <div className="relative w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead>
            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
              <th className="h-12 px-4 text-left align-middle font-medium">
                <Checkbox />
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium">Name</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Value</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Preview</th>
              {showDictionary && <th className="h-12 px-4 text-left align-middle font-medium">Dictionary</th>}
              <th className="h-12 px-4 text-left align-middle font-medium">Description</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Contexts</th>
              <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTokens.map((token) =>
              editingTokenId === token.id ? (
                <EditableTokenRow
                  key={token.id}
                  token={token}
                  showDictionary={showDictionary}
                  onSave={handleSaveToken}
                  onCancel={handleCancelEdit}
                />
              ) : (
                <tr
                  key={token.id}
                  className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted cursor-pointer"
                  onDoubleClick={() => handleEditToken(token.id)}
                >
                  <td className="p-4 align-middle">
                    <Checkbox />
                  </td>
                  <td className="p-4 align-middle font-mono text-xs">{token.name}</td>
                  <td className="p-4 align-middle font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span>{token.value}</span>
                      {token.reference && (
                        <Badge variant="outline" className="text-xs">
                          References: {token.reference}
                        </Badge>
                      )}
                      {token.isOverridden && (
                        <Badge variant="secondary" className="text-xs">
                          Overridden
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="p-4 align-middle">
                    <TokenPreview token={token} />
                  </td>
                  {showDictionary && (
                    <td className="p-4 align-middle">
                      <div className="flex items-center gap-2">
                        <span>{token.dictionaryName}</span>
                        {token.source !== token.dictionaryId && (
                          <Badge variant="outline" className="text-xs">
                            Inherited
                          </Badge>
                        )}
                      </div>
                    </td>
                  )}
                  <td className="p-4 align-middle">{token.description}</td>
                  <td className="p-4 align-middle">
                    {Object.keys(token.contextualValues).length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {Object.keys(token.contextualValues).map((context) => (
                          <Badge key={context} variant="outline" className="text-xs">
                            {context}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <span className="text-muted-foreground">None</span>
                    )}
                  </td>
                  <td className="p-4 align-middle">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleEditToken(token.id)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleCopyValue(token.value)}>
                          <Copy className="mr-2 h-4 w-4" />
                          Copy Value
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
