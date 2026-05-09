
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Filter, MessageSquare, Mail } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function TeamPage() {
  const members = [
    { name: "Alex Morgan", role: "Product Manager", projects: 4, skills: ["Strategy", "Leadership", "Agile"] },
    { name: "Sam Smith", role: "Frontend Lead", projects: 3, skills: ["React", "Next.js", "Tailwind"] },
    { name: "Jane Doe", role: "Lead Designer", projects: 5, skills: ["Figma", "Design Systems", "UX"] },
    { name: "Chris Lee", role: "Backend Architect", projects: 2, skills: ["Node.js", "PostgreSQL", "Cloud"] },
    { name: "Emily Wang", role: "QA Engineer", projects: 6, skills: ["Automation", "Cypress", "Testing"] },
    { name: "David Kim", role: "DevOps Engineer", projects: 3, skills: ["Docker", "Kubernetes", "AWS"] },
  ]

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Team Management</h1>
          <p className="text-muted-foreground">View and manage roles for your entire organization.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Invite New Member
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search members by name, role or skill..." className="pl-10" />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
          <Button variant="outline">Role: All</Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {members.map((member, i) => (
          <Card key={i} className="overflow-hidden hover:border-primary/40 transition-colors">
            <CardHeader className="text-center bg-muted/10 pb-4">
              <Avatar className="h-20 w-20 mx-auto ring-4 ring-white shadow-md">
                <AvatarImage src={`https://picsum.photos/seed/${member.name}/100/100`} />
                <AvatarFallback>{member.name[0]}</AvatarFallback>
              </Avatar>
              <CardTitle className="mt-4">{member.name}</CardTitle>
              <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="flex justify-around border-y py-3 text-center">
                <div>
                  <div className="text-lg font-bold">{member.projects}</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Projects</div>
                </div>
                <div className="w-px bg-border" />
                <div>
                  <div className="text-lg font-bold">98%</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Efficiency</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Expertise</div>
                <div className="flex flex-wrap gap-1.5">
                  {member.skills.map(skill => (
                    <Badge key={skill} variant="secondary" className="font-normal text-[10px]">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1 gap-2">
                  <Mail className="w-3 h-3" /> Email
                </Button>
                <Button variant="outline" size="sm" className="flex-1 gap-2">
                  <MessageSquare className="w-3 h-3" /> Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
