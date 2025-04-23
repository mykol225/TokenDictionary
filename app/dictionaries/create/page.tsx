"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DictionaryForm } from "@/components/dictionary-form"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function CreateDictionaryPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      // This would normally be an API call to create the dictionary
      console.log("Creating dictionary:", data)

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Dictionary created",
        description: `${data.name} has been created successfully.`,
      })

      // Redirect to the dictionaries list
      router.push("/dictionaries")
    } catch (error) {
      console.error("Error creating dictionary:", error)
      toast({
        title: "Error",
        description: "Failed to create dictionary. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Create Dictionary</h1>
        <p className="text-muted-foreground mt-1">Create a new design token dictionary</p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Dictionary Details</CardTitle>
          <CardDescription>Enter the details for your new design token dictionary</CardDescription>
        </CardHeader>
        <CardContent>
          <DictionaryForm onSubmit={handleSubmit} onCancel={() => router.push("/dictionaries")} isLoading={isLoading} />
        </CardContent>
      </Card>

      <Toaster />
    </div>
  )
}
