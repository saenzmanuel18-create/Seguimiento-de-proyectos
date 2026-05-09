
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MOCK_PROJECTS } from "@/lib/mock-store"
import { Plus, Search, Filter, MoreVertical, Users, Calendar } from "lucide-react"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function ProjectsPage() {
  const [search, setSearch] = useState("")

  const filteredProjects = MOCK_PROJECTS.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Projects</h1>
          <p className="text-muted-foreground">Manage and track all your active team projects.</p>
        </div>
        <Link href="/projects/new">
          <Button className="w-full md:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name or description..." 
            className="pl-10" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" size="icon" className="shrink-0">
            <Filter className="w-4 h-4" />
          </Button>
          <Button variant="outline" className="flex-1 sm:flex-none">
            Status: All
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="flex flex-col overflow-hidden group hover:border-primary/50 transition-colors">
            <div 
              className="h-40 w-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${project.imageUrl})` }}
            >
              <div className="w-full h-full bg-black/20 group-hover:bg-black/10 transition-colors flex items-start justify-end p-4">
                <Badge className={cn(
                  "shadow-sm border-none font-medium capitalize",
                  project.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'
                )}>
                  {project.status}
                </Badge>
              </div>
            </div>
            
            <CardHeader className="flex-1">
              <div className="flex justify-between items-start gap-2">
                <CardTitle className="leading-tight group-hover:text-primary transition-colors">
                  <Link href={`/projects/${project.id}`}>
                    {project.name}
                  </Link>
                </CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit Details</DropdownMenuItem>
                    <DropdownMenuItem>Archive Project</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardDescription className="line-clamp-2 mt-2">
                {project.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-muted-foreground">Completion</span>
                  <span>{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-1.5" />
              </div>
              
              <div className="flex justify-between items-center text-sm text-muted-foreground pt-2">
                <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  <span>{project.teamSize} Members</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>{project.deadline}</span>
                </div>
              </div>
            </CardContent>
            
            <CardFooter className="border-t bg-muted/20 p-4">
              <Link href={`/projects/${project.id}`} className="w-full">
                <Button variant="secondary" className="w-full bg-white hover:bg-white/90">
                  View Board
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
