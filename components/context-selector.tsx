"use client"

import { useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
]

const formFactors = [
  { value: "desktop", label: "Desktop" },
  { value: "tablet", label: "Tablet" },
  { value: "mobile", label: "Mobile" },
]

const densities = [
  { value: "default", label: "Default" },
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
]

const directions = [
  { value: "ltr", label: "Left to Right (LTR)" },
  { value: "rtl", label: "Right to Left (RTL)" },
]

export default function ContextSelector() {
  const [theme, setTheme] = useState("light")
  const [formFactor, setFormFactor] = useState("desktop")
  const [density, setDensity] = useState<string | null>(null)
  const [direction, setDirection] = useState<string | null>(null)

  const [themeOpen, setThemeOpen] = useState(false)
  const [formFactorOpen, setFormFactorOpen] = useState(false)
  const [densityOpen, setDensityOpen] = useState(false)
  const [directionOpen, setDirectionOpen] = useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="text-sm font-medium">Context:</div>

      <Popover open={themeOpen} onOpenChange={setThemeOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={themeOpen}
            className="w-[120px] justify-between"
            size="sm"
          >
            {theme ? themes.find((t) => t.value === theme)?.label : "Theme..."}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder="Search theme..." />
            <CommandList>
              <CommandEmpty>No theme found.</CommandEmpty>
              <CommandGroup>
                {themes.map((t) => (
                  <CommandItem
                    key={t.value}
                    value={t.value}
                    onSelect={(currentValue) => {
                      setTheme(currentValue === theme ? "" : currentValue)
                      setThemeOpen(false)
                    }}
                  >
                    <Check className={cn("mr-2 h-4 w-4", theme === t.value ? "opacity-100" : "opacity-0")} />
                    {t.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <Popover open={formFactorOpen} onOpenChange={setFormFactorOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={formFactorOpen}
            className="w-[120px] justify-between"
            size="sm"
          >
            {formFactor ? formFactors.find((ff) => ff.value === formFactor)?.label : "Form Factor..."}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder="Search form factor..." />
            <CommandList>
              <CommandEmpty>No form factor found.</CommandEmpty>
              <CommandGroup>
                {formFactors.map((ff) => (
                  <CommandItem
                    key={ff.value}
                    value={ff.value}
                    onSelect={(currentValue) => {
                      setFormFactor(currentValue === formFactor ? "" : currentValue)
                      setFormFactorOpen(false)
                    }}
                  >
                    <Check className={cn("mr-2 h-4 w-4", formFactor === ff.value ? "opacity-100" : "opacity-0")} />
                    {ff.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <Popover open={densityOpen} onOpenChange={setDensityOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={densityOpen}
            className="w-[120px] justify-between"
            size="sm"
          >
            {density ? densities.find((d) => d.value === density)?.label : "Density..."}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder="Search density..." />
            <CommandList>
              <CommandEmpty>No density found.</CommandEmpty>
              <CommandGroup>
                {densities.map((d) => (
                  <CommandItem
                    key={d.value}
                    value={d.value}
                    onSelect={(currentValue) => {
                      setDensity(currentValue === density ? null : currentValue)
                      setDensityOpen(false)
                    }}
                  >
                    <Check className={cn("mr-2 h-4 w-4", density === d.value ? "opacity-100" : "opacity-0")} />
                    {d.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <Popover open={directionOpen} onOpenChange={setDirectionOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={directionOpen}
            className="w-[120px] justify-between"
            size="sm"
          >
            {direction ? directions.find((d) => d.value === direction)?.label : "Direction..."}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder="Search direction..." />
            <CommandList>
              <CommandEmpty>No direction found.</CommandEmpty>
              <CommandGroup>
                {directions.map((d) => (
                  <CommandItem
                    key={d.value}
                    value={d.value}
                    onSelect={(currentValue) => {
                      setDirection(currentValue === direction ? null : currentValue)
                      setDirectionOpen(false)
                    }}
                  >
                    <Check className={cn("mr-2 h-4 w-4", direction === d.value ? "opacity-100" : "opacity-0")} />
                    {d.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {(theme || formFactor || density || direction) && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setTheme("light")
            setFormFactor("desktop")
            setDensity(null)
            setDirection(null)
          }}
          className="h-8 px-2 text-xs"
        >
          Reset
        </Button>
      )}
    </div>
  )
}
