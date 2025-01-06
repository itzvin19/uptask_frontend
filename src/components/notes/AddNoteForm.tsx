import { NoteFormData } from "@/types/index"
import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createNote } from "@/api/NoteAPI"
import { toast } from "react-toastify"
import { useLocation, useParams } from "react-router-dom"

function AddNoteForm() {

    const initialValues: NoteFormData = {
        content: ''
    }
    const location = useLocation()
    const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues })
    const params = useParams()
    const queryClient = useQueryClient()

    const projectId = params.projectId!

    const queryParams = new URLSearchParams(location.search)
    const taskId = queryParams.get('viewTask')!

    const { mutate } = useMutation({
        mutationFn: createNote,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['task', taskId] })
            toast.success(data)
            reset()
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })

    const handleCreateNoteForm = (formData: NoteFormData) => {
        mutate({ formData, projectId, taskId })
    }

    return (
        <form
            onSubmit={handleSubmit(handleCreateNoteForm)}
            className="space-y-3"
            noValidate>
            <div className="flex flex-col gap-2">
                <label htmlFor="content" className="font-bold">Crear Nota</label>
                <input type="text" id="content" placeholder="Contenido de la nota" className="w-full p-3 border border-gray-300"
                    {...register('content', {
                        required: 'Debe colocar algo en la nota'
                    })} />
                {errors.content &&
                    <ErrorMessage>{errors.content.message}</ErrorMessage>}
            </div>
            <input type="submit" value="Crear Nota"
                className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-2 text-white font-black cursor-pointer" />
        </form>
    )
}

export default AddNoteForm