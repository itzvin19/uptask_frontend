import { getTaskById } from "@/api/TaskAPI"
import { useQuery } from "@tanstack/react-query"
import { Navigate, useLocation, useParams } from "react-router-dom"
import EditTaskModal from "./EditTaskModal"
function EditTaskData() {
    const location = useLocation()
    const params = useParams()
    const projectId = params.projectId!

    const queryParams = new URLSearchParams(location.search)
    const taskId = queryParams.get('editTask')!

    const { data, isError } = useQuery({
        queryFn: () => getTaskById({ projectId, taskId }),
        queryKey: ['task', taskId],
        enabled: !!taskId
    })

    if (isError) return <Navigate to='/404'/>
    if (data)
        return (
            <EditTaskModal data={data} taskId={taskId} />
        )
}

export default EditTaskData