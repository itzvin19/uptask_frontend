import { api } from "@/lib/axios"
import { Note, NoteFormData } from "../types"
import { isAxiosError } from "axios"

type NoteAPIType = {
    formData: NoteFormData,
    projectId: string,
    taskId: string
    noteId: Note['_id']
}

export const createNote = async ({ formData, projectId, taskId }: Pick<NoteAPIType, 'formData' | 'projectId' | 'taskId'>) => {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/notes`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const deleteNote = async ({ projectId, taskId, noteId }: Pick<NoteAPIType, 'projectId' | 'taskId' | 'noteId'>) => {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/notes/${noteId}`
        const { data } = await api.delete<string>(url)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}