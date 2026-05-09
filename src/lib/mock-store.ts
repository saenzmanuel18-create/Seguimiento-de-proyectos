
export type TaskStatus = 'To Do' | 'In Progress' | 'Done'

export interface Task {
  id: string
  projectId: string
  name: string
  description: string
  status: TaskStatus
  dueDate: string
  assignee: string
}

export interface Project {
  id: string
  name: string
  description: string
  status: 'active' | 'completed' | 'on-hold'
  progress: number
  deadline: string
  teamSize: number
  imageUrl: string
}

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Modernizing the corporate website with a focus on mobile responsiveness and SEO.',
    status: 'active',
    progress: 65,
    deadline: '2024-05-20',
    teamSize: 5,
    imageUrl: 'https://picsum.photos/seed/project1/800/400'
  },
  {
    id: '2',
    name: 'Mobile App Launch',
    description: 'Finalizing the beta version and preparing for App Store and Play Store submission.',
    status: 'active',
    progress: 40,
    deadline: '2024-06-15',
    teamSize: 8,
    imageUrl: 'https://picsum.photos/seed/project2/800/400'
  },
  {
    id: '3',
    name: 'Q3 Marketing Strategy',
    description: 'Planning campaigns and content calendars for the upcoming quarter.',
    status: 'on-hold',
    progress: 10,
    deadline: '2024-07-01',
    teamSize: 3,
    imageUrl: 'https://picsum.photos/seed/project3/800/400'
  }
]

export const MOCK_TASKS: Task[] = [
  { id: 't1', projectId: '1', name: 'Design Homepage', description: 'Create high-fidelity mockups.', status: 'Done', dueDate: '2024-04-10', assignee: 'Alex Morgan' },
  { id: 't2', projectId: '1', name: 'Develop Header', description: 'Implement responsive navigation.', status: 'In Progress', dueDate: '2024-04-15', assignee: 'Sam Smith' },
  { id: 't3', projectId: '1', name: 'SEO Audit', description: 'Review current keywords.', status: 'To Do', dueDate: '2024-04-20', assignee: 'Jane Doe' },
  { id: 't4', projectId: '2', name: 'API Integration', description: 'Connect backend services.', status: 'In Progress', dueDate: '2024-05-01', assignee: 'Chris Lee' },
]
