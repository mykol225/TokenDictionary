"use client"

import { useState } from "react"
import { Edit, Plus, RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import TokensTable from "@/components/tokens-table"
import ContextSelector from "@/components/context-selector"
import { EditDictionaryDialog } from "@/components/edit-dictionary-dialog"
import { Toaster } from "@/components/ui/toaster"

export default function DictionaryPage({ params }: { params: { id: string } }) {
  const [editDialogOpen, setEditDialogOpen] = useState(false)

  // This would normally come from an API or database
  const dictionary = {
    id: params.id,
    name: params.id === "global-brand" ? "Global Brand" : "Product A",
    type: params.id === "global-brand" ? "parent" : "sub",
    parentId: params.id === "global-brand" ? null : "global-brand",
    description:
      params.id === "global-brand"
        ? "Core brand design tokens for the entire organization"
        : "Design tokens for Product A, inheriting from Global Brand",
    tokenCount: params.id === "global-brand" ? 156 : 42,
    lastUpdated: "2025-04-01T09:15:00Z",
    defaultContexts: {
      theme: "light",
      formFactor: "desktop",
      density: null,
      direction: null,
    },
  }

  return (
    <div className="container py-10">
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight">{dictionary.name}</h1>
              <Badge variant={dictionary.type === "parent" ? "default" : "secondary"}>
                {dictionary.type === "parent" ? "Parent" : "Sub"}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">{dictionary.description}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <ContextSelector />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1">
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Refresh</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-1" onClick={() => setEditDialogOpen(true)}>
              <Edit className="h-3.5 w-3.5" />
              <span>Edit Details</span>
            </Button>
            <Button size="sm" className="gap-1">
              <Plus className="h-3.5 w-3.5" />
              <span>Add Token</span>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All Tokens</TabsTrigger>
            <TabsTrigger value="colors">Colors</TabsTrigger>
            <TabsTrigger value="typography">Typography</TabsTrigger>
            <TabsTrigger value="spacing">Spacing</TabsTrigger>
            <TabsTrigger value="radius">Corner Radius</TabsTrigger>
            <TabsTrigger value="effects">Effects</TabsTrigger>
            <TabsTrigger value="icons">Icons</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-6">
            <TokensTable category="all" dictionaryId={params.id} />
          </TabsContent>
          <TabsContent value="colors" className="mt-6">
            <TokensTable category="colors" dictionaryId={params.id} />
          </TabsContent>
          <TabsContent value="typography" className="mt-6">
            <TokensTable category="typography" dictionaryId={params.id} />
          </TabsContent>
          <TabsContent value="spacing" className="mt-6">
            <TokensTable category="spacing" dictionaryId={params.id} />
          </TabsContent>
          <TabsContent value="radius" className="mt-6">
            <TokensTable category="radius" dictionaryId={params.id} />
          </TabsContent>
          <TabsContent value="effects" className="mt-6">
            <TokensTable category="effects" dictionaryId={params.id} />
          </TabsContent>
          <TabsContent value="icons" className="mt-6">
            <TokensTable category="icons" dictionaryId={params.id} />
          </TabsContent>
        </Tabs>
      </div>

      <EditDictionaryDialog dictionary={dictionary} open={editDialogOpen} onOpenChange={setEditDialogOpen} />

      <Toaster />
    </div>
  )
}
