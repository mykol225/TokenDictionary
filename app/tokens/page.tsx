"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import TokensTable from "@/components/tokens-table"
import ContextSelector from "@/components/context-selector"
import { Plus, Search } from "lucide-react"
import { Toaster } from "@/components/ui/toaster"

export default function TokensPage() {
  return (
    <div className="container py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Design Tokens</h1>
          <p className="text-muted-foreground mt-1">Manage your design tokens across all dictionaries</p>
        </div>
        <Button className="gap-1">
          <Plus className="h-4 w-4" />
          <span>Create Token</span>
        </Button>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="flex items-center gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search tokens..." className="pl-8" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Dictionary" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Dictionaries</SelectItem>
                <SelectItem value="global-brand">Global Brand</SelectItem>
                <SelectItem value="product-a">Product A</SelectItem>
                <SelectItem value="product-b">Product B</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <ContextSelector />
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
            <TokensTable category="all" showDictionary />
          </TabsContent>
          <TabsContent value="colors" className="mt-6">
            <TokensTable category="colors" showDictionary />
          </TabsContent>
          <TabsContent value="typography" className="mt-6">
            <TokensTable category="typography" showDictionary />
          </TabsContent>
          <TabsContent value="spacing" className="mt-6">
            <TokensTable category="spacing" showDictionary />
          </TabsContent>
          <TabsContent value="radius" className="mt-6">
            <TokensTable category="radius" showDictionary />
          </TabsContent>
          <TabsContent value="effects" className="mt-6">
            <TokensTable category="effects" showDictionary />
          </TabsContent>
          <TabsContent value="icons" className="mt-6">
            <TokensTable category="icons" showDictionary />
          </TabsContent>
        </Tabs>
      </div>

      <Toaster />
    </div>
  )
}
