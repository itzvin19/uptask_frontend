import { z } from "zod"

export const authSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    current_password: z.string(),
    password: z.string(),
    password_confirmation: z.string(),
    token: z.string()
})

export type Auth = z.infer<typeof authSchema>
export type UserLoginForm = Pick<Auth, 'email' | 'password'>
export type UserRegistrationForm = Pick<Auth, 'email' | 'password' | 'password_confirmation' | 'name'>
export type RequestConfirmationCodeForm = Pick<Auth, 'email'>
export type ForgotPasswordForm = Pick<Auth, 'email'>
export type DeleteProjectForm = Pick<Auth, 'password'>
export type NewPasswordForm = Pick<Auth, 'password' | 'password_confirmation'>
export type UpdateUserPasswordForm = Pick<Auth, 'current_password' | 'password' | 'password_confirmation'>

/* Users */

export const userSchema = authSchema.pick({
    name: true,
    email: true
}).extend({
    _id: z.string()
})
export type User = z.infer<typeof userSchema>
export type ProfileFormData = Pick<User, 'name' | 'email'>

export type ConfirmType = Pick<Auth, 'token'>

export const taskStatusSchema = z.enum(["pending", "onHold", "inProgress", "underReview", "completed"])

export const noteSchema = z.object({
    _id: z.string(),
    content: z.string(),
    createdBy: userSchema,
    task: z.string(),
    createdAt: z.string()
})

export const taskSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    project: z.string(),
    status: taskStatusSchema,
    createdAt: z.string(),
    updatedAt: z.string(),
    notes: z.array(noteSchema.extend({
        createdBy: userSchema
    })),
    completedBy: z.array(z.object({
        _id: z.string(),
        user: userSchema,
        status: taskStatusSchema
    }))
})

export const taskProjectSchema = taskSchema.pick({
    _id: true,
    name: true,
    description: true,
    status: true
})

export type Task = z.infer<typeof taskSchema>
export type TaskFormData = Pick<Task, 'name' | 'description'>
export type TaskStatus = z.infer<typeof taskStatusSchema>
export type TaskProject = z.infer<typeof taskProjectSchema>


export const projectSchema = z.object({
    _id: z.string(),
    projectName: z.string(),
    clientName: z.string(),
    description: z.string(),
    manager: z.string(userSchema.pick({ _id: true })),
    tasks: z.array(taskProjectSchema),
    team: z.array(userSchema.pick({ _id: true }))
})

export const editProjectSchema = projectSchema.pick({
    projectName: true,
    clientName: true,
    description: true
})

export const projectDashboardView = z.array(
    projectSchema.pick({
        _id: true,
        projectName: true,
        clientName: true,
        description: true,
        manager: true
    })
)

export const teamMemberSchema = userSchema.pick({
    email: true,
    name: true,
    _id: true
})



export type Note = z.infer<typeof noteSchema>
export type NoteFormData = Pick<Note, 'content'>

export type TeamMember = z.infer<typeof teamMemberSchema>

export type TeamMemberForm = Pick<TeamMember, 'email'>

export const teamMembersSchema = z.array(teamMemberSchema)

export type Project = z.infer<typeof projectSchema>
export type ProjectFormData = Pick<Project, 'projectName' | 'clientName' | 'description'>
