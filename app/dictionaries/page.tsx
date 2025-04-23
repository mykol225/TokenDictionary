import Link from "next/link"
import { PlusCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function DictionariesPage() {
  // This would normally come from an API or database
  const dictionaries = [
    {
      id: "global-brand",
      name: "Global Brand",
      type: "parent",
      description: "Core brand design tokens for the entire organization",
      tokenCount: 156,
      lastUpdated: "2025-03-15T14:30:00Z",
    },
    {
      id: "product-a",
      name: "Product A",
      type: "sub",
      parentId: "global-brand",
      description: "Design tokens for Product A, inheriting from Global Brand",
      tokenCount: 42,
      lastUpdated: "2025-04-01T09:15:00Z",
    },
    {
      id: "product-b",
      name: "Product B",
      type: "sub",
      parentId: "global-brand",
      description: "Design tokens for Product B, inheriting from Global Brand",
      tokenCount: 38,
      lastUpdated: "2025-03-28T16:45:00Z",
    },
    {
      id: "marketing",
      name: "Marketing",
      type: "sub",
      parentId: "global-brand",
      description: "Design tokens for marketing materials",
      tokenCount: 24,
      lastUpdated: "2025-03-20T11:30:00Z",
    },
  ]

  return (
    <div className="container py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Design Dictionaries</h1>
          <p className="text-muted-foreground mt-1">Manage your design token dictionaries</p>
        </div>
        <Link href="/dictionaries/create">
          <Button className="gap-1">
            <PlusCircle className="h-4 w-4" />
            <span>Create Dictionary</span>
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {dictionaries.map((dictionary) => (
          <Link key={dictionary.id} href={`/dictionaries/${dictionary.id}`} className="block">
            <Card className="h-full transition-all hover:shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{dictionary.name}</CardTitle>
                  <Badge variant={dictionary.type === "parent" ? "default" : "secondary"}>
                    {dictionary.type === "parent" ? "Parent" : "Sub"}
                  </Badge>
                </div>
                <CardDescription>{dictionary.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Tokens</p>
                    <p className="font-medium">{dictionary.tokenCount}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Last Updated</p>
                    <p className="font-medium">{new Date(dictionary.lastUpdated).toLocaleDateString()}</p>
                  </div>
                  {dictionary.type === "sub" && (
                    <div className="col-span-2 mt-2">
                      <p className="text-muted-foreground">Inherits From</p>
                      <p className="font-medium">Global Brand</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
