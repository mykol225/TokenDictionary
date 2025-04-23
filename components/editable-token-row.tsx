"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Check, X, Plus, Trash } from "lucide-react"
import TokenPreview from "@/components/token-preview"
import { Checkbox } from "@/components/ui/checkbox"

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

interface EditableTokenRowProps {
  token: Token
  showDictionary?: boolean
  onSave: (updatedToken: Token) => void
  onCancel: () => void
}

export default function EditableTokenRow({ token, showDictionary = false, onSave, onCancel }: EditableTokenRowProps) {
  const [editedToken, setEditedToken] = useState<Token>({ ...token })
  const [newContextKey, setNewContextKey] = useState("")
  const [newContextValue, setNewContextValue] = useState("")
  const [showAddContext, setShowAddContext] = useState(false)

  const handleChange = (field: keyof Token, value: any) => {
    setEditedToken((prev) => ({ ...prev, [field]: value }))
  }

  const handleContextChange = (key: string, value: string) => {
    setEditedToken((prev) => ({
      ...prev,
      contextualValues: {
        ...prev.contextualValues,
        [key]: value,
      },
    }))
  }

  const handleRemoveContext = (key: string) => {
    setEditedToken((prev) => {
      const newContexts = { ...prev.contextualValues }
      delete newContexts[key]
      return {
        ...prev,
        contextualValues: newContexts,
      }
    })
  }

  const handleAddContext = () => {
    if (newContextKey && newContextValue) {
      handleContextChange(newContextKey, newContextValue)
      setNewContextKey("")
      setNewContextValue("")
      setShowAddContext(false)
    }
  }

  return (
    <tr className="border-b transition-colors bg-muted/30">
      <td className="p-4 align-middle">
        <Checkbox />
      </td>
      <td className="p-4 align-middle">
        <Input
          value={editedToken.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className="font-mono text-xs h-8"
        />
      </td>
      <td className="p-4 align-middle">
        <Input
          value={editedToken.value}
          onChange={(e) => handleChange("value", e.target.value)}
          className="font-mono text-xs h-8"
        />
      </td>
      <td className="p-4 align-middle">
        <TokenPreview token={editedToken} />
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
      <td className="p-4 align-middle">
        <Textarea
          value={editedToken.description}
          onChange={(e) => handleChange("description", e.target.value)}
          className="text-xs min-h-[60px]"
        />
      </td>
      <td className="p-4 align-middle">
        <div className="space-y-2">
          {Object.entries(editedToken.contextualValues).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {key}
              </Badge>
              <Input value={value} onChange={(e) => handleContextChange(key, e.target.value)} className="h-7 text-xs" />
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => handleRemoveContext(key)}
                title="Remove context"
              >
                <Trash className="h-3 w-3" />
              </Button>
            </div>
          ))}

          {showAddContext ? (
            <div className="flex items-center gap-2 mt-2">
              <Input
                placeholder="Context key"
                value={newContextKey}
                onChange={(e) => setNewContextKey(e.target.value)}
                className="h-7 text-xs"
              />
              <Input
                placeholder="Value"
                value={newContextValue}
                onChange={(e) => setNewContextValue(e.target.value)}
                className="h-7 text-xs"
              />
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={handleAddContext}
                title="Add context"
                disabled={!newContextKey || !newContextValue}
              >
                <Check className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => setShowAddContext(false)}
                title="Cancel"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ) : (
            <Button variant="outline" size="sm" className="h-7 text-xs w-full" onClick={() => setShowAddContext(true)}>
              <Plus className="h-3 w-3 mr-1" /> Add Context
            </Button>
          )}
        </div>
      </td>
      <td className="p-4 align-middle">
        <div className="flex items-center gap-2">
          <Button size="sm" className="h-8" onClick={() => onSave(editedToken)}>
            Save
          </Button>
          <Button variant="outline" size="sm" className="h-8" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </td>
    </tr>
  )
}
