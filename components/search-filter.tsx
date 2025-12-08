"use client"

import { useState } from "react"
import { Search, X } from "lucide-react"

interface SearchFilterProps {
  onSearch: (filters: SearchFilters) => void
  locations: string[]
  minAge?: number
  maxAge?: number
}

export interface SearchFilters {
  name: string
  location: string
  ageGap: number | null
}

export default function SearchFilter({ onSearch, locations, minAge = 30, maxAge = 60 }: SearchFilterProps) {
  const [name, setName] = useState("")
  const [location, setLocation] = useState("")
  const [ageGap, setAgeGap] = useState<number | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const updateFilters = (newName: string, newLocation: string, newAgeGap: number | null) => {
    setName(newName)
    setLocation(newLocation)
    setAgeGap(newAgeGap)
    onSearch({ name: newName, location: newLocation, ageGap: newAgeGap })
  }

  const handleClear = () => {
    updateFilters("", "", null)
  }

  const hasActiveFilters = name || location || ageGap

  return (
    <div className="mb-8 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-3">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name..."
            value={name}
            onChange={(e) => {
              updateFilters(e.target.value, location, ageGap)
            }}
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
          />
          {hasActiveFilters && (
            <button
              onClick={handleClear}
              className="p-1 hover:bg-muted rounded transition-colors"
              title="Clear filters"
            >
              <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="text-sm font-medium text-primary hover:text-accent transition-colors"
      >
        {showFilters ? "Hide Filters" : "Show Filters"}
        {hasActiveFilters && <span className="ml-2 inline-block w-2 h-2 bg-primary rounded-full"></span>}
      </button>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-card border border-border rounded-lg">
          {/* Location Filter */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Location</label>
            <select
              value={location}
              onChange={(e) => {
                updateFilters(name, e.target.value, ageGap)
              }}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Age Gap Filter */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Age Gap Preference</label>
            <select
              value={ageGap || ""}
              onChange={(e) => {
                const val = e.target.value ? Number.parseInt(e.target.value) : null
                updateFilters(name, location, val)
              }}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Any Age Gap</option>
              <option value="30-38">30 to 38 years</option>
              <option value="39-43">39 to 43 years</option>
              <option value="44-47">44 to 47 years</option>
              <option value="48-54">48 to 54 years</option>
              <option value="55-60">55 to 60 years</option>
              <option value="30-60">Any gap</option>
            </select>
          </div>
        </div>
      )}
    </div>
  )
}
