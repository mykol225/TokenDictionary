"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"

interface DictionaryFormProps {
  dictionary?: {
    id: string
    name: string
    description: string
    type: "parent" | "sub"
    parentId?: string | null
    defaultContexts?: {
      theme?: string
      formFactor?: string
      density?: string
      direction?: string
    }
  }
  onSubmit: (data: any) => void
  onCancel: () => void
  isLoading?: boolean
}

export function DictionaryForm({ dictionary, onSubmit, onCancel, isLoading = false }: DictionaryFormProps) {
  const [name, setName] = useState(dictionary?.name || "")
  const [description, setDescription] = useState(dictionary?.description || "")
  const [type, setType] = useState<"parent" | "sub">(dictionary?.type || "parent")
  const [parentId, setParentId] = useState<string | null>(dictionary?.parentId || null)
  const [defaultContexts, setDefaultContexts] = useState(
    dictionary?.defaultContexts || {
      theme: "light",
      formFactor: "desktop",
      density: null,
      direction: null,
    },
  )

  // This would normally come from an API or database
  const availableDictionaries = [
    { id: "global-brand", name: "Global Brand" },
    { id: "marketing", name: "Marketing" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      id: dictionary?.id,
      name,
      description,
      type,
      parentId: type === "sub" ? parentId : null,
      defaultContexts,
    })
  }

  const updateContext = (key: string, value: string | null) => {
    setDefaultContexts((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Tabs defaultValue="details">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="details">Dictionary Details</TabsTrigger>
          <TabsTrigger value="contexts">Default Contexts</TabsTrigger>
        </TabsList>
        <TabsContent value="details" className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Dictionary Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Global Brand, Product A"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the purpose of this dictionary"
            />
          </div>

          <div className="space-y-2">
            <Label>Dictionary Type</Label>
            <RadioGroup
              value={type}
              onValueChange={(value) => setType(value as "parent" | "sub")}
              className="flex flex-col space-y-1"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="parent" id="parent" />
                <Label htmlFor="parent" className="font-normal">
                  Parent Dictionary
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sub" id="sub" />
                <Label htmlFor="sub" className="font-normal">
                  Sub Dictionary (inherits from a parent)
                </Label>
              </div>
            </RadioGroup>
          </div>

          {type === "sub" && (
            <div className="space-y-2">
              <Label htmlFor="parent">Parent Dictionary</Label>
              <Select value={parentId || ""} onValueChange={setParentId}>
                <SelectTrigger id="parent">
                  <SelectValue placeholder="Select a parent dictionary" />
                </SelectTrigger>
                <SelectContent>
                  {availableDictionaries.map((dict) => (
                    <SelectItem key={dict.id} value={dict.id}>
                      {dict.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                The new dictionary will inherit all tokens from the parent.
              </p>
            </div>
          )}
        </TabsContent>
        <TabsContent value="contexts" className="pt-4">
          <p className="text-sm text-muted-foreground mb-4">
            Set the default contexts for this dictionary. These will be used when no specific context is provided.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <Label htmlFor="theme">Theme</Label>
                  <Select value={defaultContexts.theme || ""} onValueChange={(value) => updateContext("theme", value)}>
                    <SelectTrigger id="theme">
                      <SelectValue placeholder="Select a theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <Label htmlFor="formFactor">Form Factor</Label>
                  <Select
                    value={defaultContexts.formFactor || ""}
                    onValueChange={(value) => updateContext("formFactor", value)}
                  >
                    <SelectTrigger id="formFactor">
                      <SelectValue placeholder="Select a form factor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="desktop">Desktop</SelectItem>
                      <SelectItem value="tablet">Tablet</SelectItem>
                      <SelectItem value="mobile">Mobile</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <Label htmlFor="density">Density</Label>
                  <Select
                    value={defaultContexts.density || ""}
                    onValueChange={(value) => updateContext("density", value)}
                  >
                    <SelectTrigger id="density">
                      <SelectValue placeholder="Select a density" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default</SelectItem>
                      <SelectItem value="compact">Compact</SelectItem>
                      <SelectItem value="comfortable">Comfortable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <Label htmlFor="direction">Direction</Label>
                  <Select
                    value={defaultContexts.direction || ""}
                    onValueChange={(value) => updateContext("direction", value)}
                  >
                    <SelectTrigger id="direction">
                      <SelectValue placeholder="Select a direction" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ltr">Left to Right (LTR)</SelectItem>
                      <SelectItem value="rtl">Right to Left (RTL)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : dictionary ? "Save Changes" : "Create Dictionary"}
        </Button>
      </div>
    </form>
  )
}
