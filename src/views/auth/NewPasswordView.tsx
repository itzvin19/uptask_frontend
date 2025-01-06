import NewPasswordForm from "@/components/auth/NewPasswordForm"
import NewPasswordToken from "@/components/auth/NewPasswordToken"
import { ConfirmType } from "@/types/index"
import { useState } from "react"

function NewPasswordView() {

    const [isValidToken, setIsValidToken] = useState<boolean>(false)
    const [token, setToken] = useState<ConfirmType['token']>('')


    return (
        <>
            <h1 className="text-5xl font-black text-white">
                Reestablecer Password
            </h1>
            <p className="text-2xl font-light text-white mt-5">
                Ingresa el código que recibiste {''}
                <span className="text-fuchsia-500 font-bold">por email</span>
            </p>

            {!isValidToken ? <NewPasswordToken setIsValidToken={setIsValidToken} token={token} setToken={setToken} /> :
                <NewPasswordForm token={token} />}
        </>
    )
}

export default NewPasswordView