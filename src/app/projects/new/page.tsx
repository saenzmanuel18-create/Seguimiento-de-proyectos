
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Sparkles, Loader2, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react"
import { suggestProjectTasks } from "@/ai/flows/ai-project-task-suggester"
import { aiResourceRoleSuggester } from "@/ai/flows/ai-resource-role-suggester"
import { Progress } from "@/components/ui/progress"

export default function NewProjectPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [projectData, setProjectData] = useState({
    name: "",
    description: "",
    deadline: "",
    complexity: "Medium"
  })
  
  const [aiSuggestions, setAiSuggestions] = useState<any>(null)
  const [aiRoles, setAiRoles] = useState<any>(null)

  const handleAiAssist = async () => {
    if (!projectData.description) return
    setLoading(true)
    try {
      const [tasksRes, rolesRes] = await Promise.all([
        suggestProjectTasks({ projectDescription: projectData.description }),
        aiResourceRoleSuggester({ 
          projectDescription: projectData.description, 
          projectComplexity: projectData.complexity 
        })
      ])
      setAiSuggestions(tasksRes.tasks)
      setAiRoles(rolesRes)
      setStep(2)
    } catch (error) {
      console.error("AI Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFinalize = () => {
    // In a real app, save to DB here
    setStep(3)
    setTimeout(() => router.push("/projects"), 2000)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Create New Project</h1>
        <div className="flex items-center gap-4 text-sm font-medium">
          <div className={cn("flex items-center gap-2", step >= 1 ? "text-primary" : "text-muted-foreground")}>
            <span className="w-6 h-6 rounded-full border flex items-center justify-center bg-white">1</span>
            Details
          </div>
          <div className="w-12 h-px bg-border" />
          <div className={cn("flex items-center gap-2", step >= 2 ? "text-primary" : "text-muted-foreground")}>
            <span className="w-6 h-6 rounded-full border flex items-center justify-center bg-white">2</span>
            AI Blueprint
          </div>
          <div className="w-12 h-px bg-border" />
          <div className={cn("flex items-center gap-2", step >= 3 ? "text-primary" : "text-muted-foreground")}>
            <span className="w-6 h-6 rounded-full border flex items-center justify-center bg-white">3</span>
            Finalize
          </div>
        </div>
      </div>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Project Fundamentals</CardTitle>
            <CardDescription>Tell us what you're building. Use more detail for better AI suggestions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Project Name</Label>
              <Input 
                id="name" 
                placeholder="e.g. Nexus Redesign 2.0" 
                value={projectData.name}
                onChange={e => setProjectData({...projectData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="desc">Detailed Description</Label>
              <Textarea 
                id="desc" 
                rows={5}
                placeholder="Describe the goals, scope, and key deliverables..." 
                value={projectData.description}
                onChange={e => setProjectData({...projectData, description: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="deadline">Deadline</Label>
                <Input 
                  id="deadline" 
                  type="date"
                  value={projectData.deadline}
                  onChange={e => setProjectData({...projectData, deadline: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="complexity">Complexity</Label>
                <select 
                  id="complexity"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={projectData.complexity}
                  onChange={e => setProjectData({...projectData, complexity: e.target.value})}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="ghost" onClick={() => router.back()}>Cancel</Button>
            <Button onClick={handleAiAssist} disabled={!projectData.description || loading} className="gap-2">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate with AI
            </Button>
          </CardFooter>
        </Card>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <Card>
            <CardHeader className="bg-primary/5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <CardTitle>AI-Suggested Task Breakdown</CardTitle>
              </div>
              <CardDescription>We've analyzed your description and drafted these initial tasks.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {aiSuggestions?.map((task: any, i: number) => (
                <div key={i} className="space-y-2 border-l-2 border-primary/20 pl-4">
                  <h3 className="font-bold text-primary">{task.name}</h3>
                  <p className="text-sm text-muted-foreground">{task.description}</p>
                  <div className="grid grid-cols-1 gap-2 mt-2">
                    {task.subtasks?.map((st: any, si: number) => (
                      <div key={si} className="text-xs bg-muted p-2 rounded flex items-center gap-2">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        <span>{st.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-accent/5">
              <CardTitle>Recommended Team Roles</CardTitle>
              <CardDescription>{aiRoles?.overallRecommendation}</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {aiRoles?.suggestedRoles.map((role: any, i: number) => (
                  <div key={i} className="p-4 border rounded-lg bg-white shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold">{role.roleName}</h4>
                      <span className="text-xs bg-accent text-white px-2 py-0.5 rounded-full">{role.estimatedCount} needed</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{role.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t mt-4 pt-4">
              <Button variant="ghost" onClick={() => setStep(1)} className="gap-2">
                <ArrowLeft className="w-4 h-4" /> Edit Details
              </Button>
              <Button onClick={handleFinalize} className="gap-2">
                Create Project <ArrowRight className="w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}

      {step === 3 && (
        <Card className="text-center p-12 space-y-6 border-none bg-transparent shadow-none">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Project Created Successfully!</h2>
            <p className="text-muted-foreground">Redirecting you to the project dashboard...</p>
          </div>
          <Progress value={100} className="w-48 mx-auto" />
        </Card>
      )}
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
