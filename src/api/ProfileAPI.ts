import { api } from "@/lib/axios";
import { ProfileFormData, UpdateUserPasswordForm } from "../types";
import { isAxiosError } from "axios";

export const updateProfile = async (formData: ProfileFormData) => {
    try {
        const { data } = await api.put<string>('/auth/profile', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const changePassword = async (formData: UpdateUserPasswordForm) => {
    try {
        const { data } = await api.post<string>('/auth/changePassword', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}