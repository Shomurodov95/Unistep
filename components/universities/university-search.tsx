"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Filter } from "lucide-react"

interface SearchFilters {
  name: string
  language: string
  direction: string
  scoreRange: number[]
}

interface UniversitySearchProps {
  onSearch: (filters: SearchFilters) => void
}

export function UniversitySearch({ onSearch }: UniversitySearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    name: "",
    language: "",
    direction: "",
    scoreRange: [56.7, 189.4],
  })

  const handleSearch = () => {
    onSearch(filters)
  }

  const handleReset = () => {
    const resetFilters = {
      name: "",
      language: "",
      direction: "",
      scoreRange: [56.7, 189.4],
    }
    setFilters(resetFilters)
    onSearch(resetFilters)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          Universitetlarni qidirish
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* University Name */}
          <div className="space-y-2">
            <Label htmlFor="university-name">Universitet nomi</Label>
            <Input
              id="university-name"
              placeholder="Universitet nomini kiriting..."
              value={filters.name}
              onChange={(e) => setFilters({ ...filters, name: e.target.value })}
            />
          </div>

          {/* Language */}
          <div className="space-y-2">
            <Label>Ta'lim tili</Label>
            <Select value={filters.language} onValueChange={(value) => setFilters({ ...filters, language: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Tilni tanlang" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Barcha tillar</SelectItem>
                <SelectItem value="uzb">O'zbek</SelectItem>
                <SelectItem value="rus">Rus</SelectItem>
                <SelectItem value="eng">Ingliz</SelectItem>
                <SelectItem value="kaz">Qozoq</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Direction */}
          <div className="space-y-2">
            <Label>Yo'nalish</Label>
            <Select value={filters.direction} onValueChange={(value) => setFilters({ ...filters, direction: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Yo'nalishni tanlang" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Barcha yo'nalishlar</SelectItem>
                <SelectItem value="iqtisodiyot">Iqtisodiyot</SelectItem>
                <SelectItem value="yuridika">Yuridika</SelectItem>
                <SelectItem value="moliya">Moliya</SelectItem>
                <SelectItem value="pedagogika">Pedagogika</SelectItem>
                <SelectItem value="tibbiyot">Tibbiyot</SelectItem>
                <SelectItem value="texnika">Texnika</SelectItem>
                <SelectItem value="it">IT</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Score Range */}
          <div className="space-y-2">
            <Label>Ball oralig'i</Label>
            <div className="px-2">
              <Slider
                value={filters.scoreRange}
                onValueChange={(value) => setFilters({ ...filters, scoreRange: value })}
                max={189.4}
                min={56.7}
                step={0.1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{filters.scoreRange[0]}</span>
                <span>{filters.scoreRange[1]}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={handleSearch} className="flex-1 sm:flex-none">
            <Search className="mr-2 h-4 w-4" />
            Qidirish
          </Button>
          <Button variant="outline" onClick={handleReset}>
            Tozalash
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
