"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DictionaryForm } from "@/components/dictionary-form"
import { toast } from "@/components/ui/use-toast"

interface EditDictionaryDialogProps {
  dictionary: {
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
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditDictionaryDialog({ dictionary, open, onOpenChange }: EditDictionaryDialogProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      // This would normally be an API call to update the dictionary
      console.log("Updating dictionary:", data)

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Dictionary updated",
        description: `${data.name} has been updated successfully.`,
      })
      onOpenChange(false)
    } catch (error) {
      console.error("Error updating dictionary:", error)
      toast({
        title: "Error",
        description: "Failed to update dictionary. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Edit Dictionary Details</DialogTitle>
        </DialogHeader>
        <DictionaryForm
          dictionary={dictionary}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  )
}
