import { Fragment, useEffect } from 'react';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getTaskById, updateStatus } from '@/api/TaskAPI';
import { toast } from 'react-toastify';
import { formatDate } from '@/utils/utils';
import { TaskTranslations } from '@/locales/es';
import { TaskStatus } from '@/types/index';
import NotesPanel from '../notes/NotesPanel';


export default function TaskModalDetails() {
    const params = useParams()
    const projectId = params.projectId!

    const queryClient = useQueryClient()

    const location = useLocation()
    const queryParams = new URLSearchParams(location.search)
    const taskId = queryParams.get('viewTask')!
    const navigate = useNavigate()

    const { data, isError, error } = useQuery({
        queryFn: () => getTaskById({ projectId, taskId }),
        queryKey: ['task', taskId],
        enabled: !!taskId,
        retry: 1
    })

    const { mutate } = useMutation({
        mutationFn: updateStatus,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['editProject', projectId] })
            queryClient.invalidateQueries({ queryKey: ['task', taskId] })
            toast.success(data)
            navigate(`/projects/${projectId}`)
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })

    const handleChangeStatus = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const status = e.target.value as TaskStatus
        const data = { projectId, taskId, status }
        mutate(data)
    }

    useEffect(() => {
        if (isError) {
            toast.error(error.message);
            navigate(`/projects/${projectId}`);
        }
    }, [isError]);

    if (data)
        return (
            <>
                <Transition appear show={!!taskId} as={Fragment}>
                    <Dialog as="div" className="relative z-10" onClose={() => { navigate(location.pathname, { replace: true }) }}>
                        <TransitionChild
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0 bg-black/60" />
                        </TransitionChild>

                        <div className="fixed inset-0 overflow-y-auto">
                            <div className="flex min-h-full items-center justify-center p-4 text-center">
                                <TransitionChild
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <DialogPanel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-16">
                                        <p className='text-sm text-slate-400'>Agregada el: {formatDate(data.createdAt)}</p>
                                        <p className='text-sm text-slate-400'>Última actualización: {formatDate(data.updatedAt)}</p>
                                        <DialogTitle
                                            as="h3"
                                            className="font-black text-4xl text-slate-600 my-5"
                                        >{data.name}
                                        </DialogTitle>
                                        <p className='text-lg text-slate-500 mb-2'>Descripción: {data.description}</p>
                                        {data.completedBy.length ? <>
                                            <p className="font-bold text-2xl text-slate-600 my-5">Historial de Cambios</p>
                                            {data.completedBy.map(x =>
                                                <p key={x._id}>
                                                    <span className='font-bold text-slate-600'>{TaskTranslations[x.status]} por: </span>
                                                    {x.user.name}
                                                </p>)
                                            }
                                        </> : null}
                                        <div className='my-5 space-y-3'>
                                            <label className='font-bold'>Estado Actual:</label>
                                            <select className='w-full p-3 bg-white border border-gray-300'
                                                onChange={handleChangeStatus}
                                                value={data.status}>
                                                {
                                                    Object.entries(TaskTranslations).map(([key, value]) =>
                                                        <option value={key} key={key}>{value}</option>
                                                    )
                                                }
                                            </select>
                                        </div>

                                        <NotesPanel notes={data.notes} />
                                    </DialogPanel>
                                </TransitionChild>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </>
        )
}