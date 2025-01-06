import { api } from "@/lib/axios";
import { isAxiosError } from "axios";
import { DeleteProjectForm, editProjectSchema, Project, projectDashboardView, ProjectFormData, projectSchema } from "@/types/index";

export const createProject = async (formData: ProjectFormData) => {
    try {
        const { data } = await api.post('/projects', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}

export const getAllProjects = async () => {
    try {
        const { data } = await api('/projects')
        const result = projectDashboardView.safeParse(data)
        if (result.success) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}

export const getProjectById = async (id: Project['_id']) => {
    try {
        const { data } = await api(`/projects/${id}`)
        const result = editProjectSchema.safeParse(data)
        
        if (result.success){
            return result.data
        }


    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}
export const getFullProject = async (id: Project['_id']) => {
    try {
        const { data } = await api(`/projects/${id}`)
        const result = projectSchema.safeParse(data)

        if (result.success){
            return result.data
        }


    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}

type ProjectAPI = {
    formData: ProjectFormData,
    projectId: Project['_id']
}

export const updateProject = async ({ formData, projectId }: ProjectAPI) => {
    try {
        const { data } = await api.put(`/projects/${projectId}`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}

export const deleteProject = async ({ id, password }: { id: Project['_id'], password: DeleteProjectForm['password'] }) => {
    try {
        const { data } = await api.post(`/projects/${id}/delete`, { password })
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data)
        }
    }
}