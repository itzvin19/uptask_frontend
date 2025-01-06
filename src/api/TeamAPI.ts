import { api } from "@/lib/axios"
import { isAxiosError } from "axios"
import { Project, TeamMember, TeamMemberForm, teamMemberSchema, teamMembersSchema } from "../types"

export const searchUserByEmail = async ({ projectId, formData }: { projectId: TeamMember['_id'], formData: TeamMemberForm }) => {
    try {
        const url = `/projects/${projectId}/team/find`
        const { data } = await api.post(url, formData)
        const result = teamMemberSchema.safeParse(data)
        if (result.success) {
            return result.data
        }
    } catch (error) {
        console.log(error)
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}
export const addMemberToProject = async ({ projectId, id }: { projectId: Project['_id'], id: TeamMember['_id'] }) => {
    try {
        const url = `/projects/${projectId}/team`
        const { data } = await api.post(url, { id })
        return data

    } catch (error) {
        console.log(error)
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}

export const getAllMembers = async (projectId: Project['_id']) => {
    try {
        const url = `/projects/${projectId}/team`
        const { data } = await api(url)
        const result = teamMembersSchema.safeParse(data)
        if (result.success) {
            return result.data
        }
    } catch (error) {
        console.log(error)
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}

export const deleteMemberFromProject = async ({ projectId, userId }: { projectId: Project['_id'], userId: TeamMember['_id'] }) => {
    try {
        const url = `/projects/${projectId}/team/${userId}`
        const { data } = await api.delete<string>(url)
        return data

    } catch (error) {
        console.log(error)
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}