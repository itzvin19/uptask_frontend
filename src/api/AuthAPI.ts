import { api } from "@/lib/axios"
import { ConfirmType, ForgotPasswordForm, NewPasswordForm, RequestConfirmationCodeForm, UserLoginForm, UserRegistrationForm, userSchema } from "../types"
import { isAxiosError } from "axios"

export const createAccount = async (formData: UserRegistrationForm) => {
    try {

        const { data } = await api.post('/auth/create-account', formData)
        return data

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const confirmAccount = async (formData: ConfirmType) => {
    try {
        const { data } = await api.post('/auth/confirm-account', formData)
        return data

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}
export const requestCode = async (formData: RequestConfirmationCodeForm) => {
    try {
        const { data } = await api.post('/auth/request-code', formData)
        return data

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const authenticateUser = async (formData: UserLoginForm) => {
    try {
        const { data } = await api.post('/auth/login', formData)
        return data

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const forgotPassword = async (formData: ForgotPasswordForm) => {
    try {
        const { data } = await api.post('/auth/forgot-password', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const validateToken = async (formData: ConfirmType) => {
    try {
        const { data } = await api.post('/auth/validate-token', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const updatePasswordWithToken = async ({ formData, token }: { formData: NewPasswordForm, token: ConfirmType['token'] }) => {
    try {
        const { data } = await api.post(`/auth/update-password/${token}`, formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const getUser = async () => {
    try {
        const { data } = await api.get(`/auth/user`)
        const result = userSchema.safeParse(data)
        if (result.success) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}