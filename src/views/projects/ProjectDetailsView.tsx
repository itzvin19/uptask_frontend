import { getFullProject } from "@/api/ProjectAPI"
import AddTaskModal from "@/components/task/AddTaskModal"
import EditTaskData from "@/components/task/EditTaskData"
import TaskList from "@/components/task/TaskList"
import TaskModalDetails from "@/components/task/TaskModalDetails"
import { useAuth } from "@/hooks/useAuth"
import { isManager } from "@/utils/policies"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"

export default function ProjectDetailsView() {

    const params = useParams()
    const projectId = params.projectId!

    const { data: user, isLoading: userLoading } = useAuth()

    const navigate = useNavigate()

    const { isLoading, isError, data } = useQuery({
        queryKey: ['editProject', projectId],
        queryFn: () => getFullProject(projectId),
        retry: false
    })

    const canEdit = useMemo(() => data?.manager === user?._id, [data, user])

    if (isLoading || userLoading) return "Cargando..."
    if (isError) return <Navigate to="/404" />
    if (data && user) return (
        <>
            <h1 className="text-5xl font-black">{data.projectName}</h1>
            <p className="text-2xl font-light text-gray-500 mt-5">{data.description}</p>

            {isManager(user._id, data.manager) &&
                <nav className="my-5 flex gap-3">
                    <button
                        type="button"
                        className="bg-purple-400 hover:bg-purple-500 px-18 p-3 text-white text-xl font-bold cursor-pointer transition-colors"
                        onClick={() => navigate(location.pathname + '?newTask=true')}>
                        Agregar Tarea
                    </button>
                    <Link
                        to='team'
                        className="bg-fuchsia-500 hover:bg-fuchsia-600 px-18 p-3 text-white text-xl font-bold cursor-pointer transition-colors"
                    >
                        Agregar colaboradores
                    </Link>
                </nav>
            }
            <TaskList tasks={data.tasks} canEdit={canEdit}/>
            <AddTaskModal />
            <EditTaskData />
            <TaskModalDetails />
        </>
    )
}
