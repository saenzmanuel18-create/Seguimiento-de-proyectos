
"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MOCK_PROJECTS, MOCK_TASKS, TaskStatus } from "@/lib/mock-store"
import { KanbanSquare, List, Users, Info, Plus, Calendar as CalendarIcon, Filter, MoreHorizontal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function ProjectDetailsPage() {
  const { id } = useParams()
  const project = MOCK_PROJECTS.find(p => p.id === id) || MOCK_PROJECTS[0]
  const tasks = MOCK_TASKS.filter(t => t.projectId === id)
  
  const [view, setView] = useState<'kanban' | 'list'>('kanban')

  const columns: TaskStatus[] = ['To Do', 'In Progress', 'Done']

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link href="/projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">Projects</Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm font-medium">{project.name}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">{project.name}</h1>
          <p className="text-muted-foreground max-w-2xl">{project.description}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <CalendarIcon className="h-4 w-4" /> Schedule
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" /> Add Task
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-2xl font-bold">On Track</span>
            </div>
          </CardContent>
        </Card>
        <Card className="md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">{project.progress}%</div>
            <Progress value={project.progress} className="h-1.5" />
          </CardContent>
        </Card>
        <Card className="md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Deadline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{project.deadline}</div>
            <span className="text-xs text-muted-foreground">22 days remaining</span>
          </CardContent>
        </Card>
        <Card className="md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Team</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <Avatar key={i} className="w-8 h-8 ring-2 ring-white">
                  <AvatarImage src={`https://picsum.photos/seed/user${i}/100/100`} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              ))}
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold ring-2 ring-white">
                +{project.teamSize - 4}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="tasks" className="w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-1 mb-6">
          <TabsList className="bg-transparent h-auto p-0 gap-8">
            <TabsTrigger value="tasks" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 pb-3 font-semibold text-lg">
              Tasks
            </TabsTrigger>
            <TabsTrigger value="team" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 pb-3 font-semibold text-lg">
              Team
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 pb-3 font-semibold text-lg">
              Settings
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-md">
            <Button 
              variant={view === 'kanban' ? 'secondary' : 'ghost'} 
              size="sm" 
              className="h-8 gap-2"
              onClick={() => setView('kanban')}
            >
              <KanbanSquare className="h-4 w-4" /> Kanban
            </Button>
            <Button 
              variant={view === 'list' ? 'secondary' : 'ghost'} 
              size="sm" 
              className="h-8 gap-2"
              onClick={() => setView('list')}
            >
              <List className="h-4 w-4" /> List
            </Button>
          </div>
        </div>

        <TabsContent value="tasks" className="mt-0 focus-visible:ring-0">
          {view === 'kanban' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto pb-4">
              {columns.map(status => (
                <div key={status} className="space-y-4 min-w-[280px]">
                  <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-primary">{status}</h3>
                      <Badge variant="secondary" className="bg-muted text-muted-foreground">
                        {tasks.filter(t => t.status === status).length}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="space-y-3 p-2 bg-muted/20 rounded-xl min-h-[400px]">
                    {tasks.filter(t => t.status === status).map(task => (
                      <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow border-none shadow-sm">
                        <CardHeader className="p-4 pb-2">
                          <CardTitle className="text-sm font-bold">{task.name}</CardTitle>
                          <CardDescription className="text-xs line-clamp-2">{task.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="p-4 pt-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                              <CalendarIcon className="h-3 w-3" />
                              {task.dueDate}
                            </div>
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={`https://picsum.photos/seed/${task.assignee}/100/100`} />
                              <AvatarFallback>{task.assignee[0]}</AvatarFallback>
                            </Avatar>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Card>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold text-muted-foreground uppercase tracking-wider text-xs">Task Name</th>
                      <th className="text-left p-4 font-semibold text-muted-foreground uppercase tracking-wider text-xs">Assignee</th>
                      <th className="text-left p-4 font-semibold text-muted-foreground uppercase tracking-wider text-xs">Due Date</th>
                      <th className="text-left p-4 font-semibold text-muted-foreground uppercase tracking-wider text-xs">Status</th>
                      <th className="p-4"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map(task => (
                      <tr key={task.id} className="border-b hover:bg-muted/10 transition-colors group">
                        <td className="p-4">
                          <div className="font-medium group-hover:text-primary transition-colors">{task.name}</div>
                          <div className="text-xs text-muted-foreground line-clamp-1">{task.description}</div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={`https://picsum.photos/seed/${task.assignee}/100/100`} />
                              <AvatarFallback>{task.assignee[0]}</AvatarFallback>
                            </Avatar>
                            <span className="text-xs">{task.assignee}</span>
                          </div>
                        </td>
                        <td className="p-4 text-xs text-muted-foreground">
                          {task.dueDate}
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className={cn(
                            "font-normal text-[10px] uppercase tracking-wider",
                            task.status === 'Done' ? 'border-emerald-200 text-emerald-600 bg-emerald-50' :
                            task.status === 'In Progress' ? 'border-amber-200 text-amber-600 bg-amber-50' : ''
                          )}>
                            {task.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-right">
                          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="team" className="mt-0">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/10">
              <div>
                <CardTitle>Project Team</CardTitle>
                <CardDescription>Members currently assigned to this project.</CardDescription>
              </div>
              <Button size="sm">Invite Member</Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  { name: "Alex Morgan", role: "Project Manager", status: "Active" },
                  { name: "Sam Smith", role: "Senior Developer", status: "Active" },
                  { name: "Jane Doe", role: "UI/UX Designer", status: "Busy" },
                  { name: "Chris Lee", role: "Backend Developer", status: "Active" }
                ].map((member, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-muted/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={`https://picsum.photos/seed/${member.name}/100/100`} />
                        <AvatarFallback>{member.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-bold">{member.name}</div>
                        <div className="text-xs text-muted-foreground">{member.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary" className={cn(
                        member.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      )}>
                        {member.status}
                      </Badge>
                      <Button variant="ghost" size="sm">Manage</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

import Link from "next/link"

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
