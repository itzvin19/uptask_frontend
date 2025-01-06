import { useDroppable } from "@dnd-kit/core"

type DropTaskProps = {
  status: string
}

function DropTask({ status }: DropTaskProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: status
  })

  const style = {
    opacity: isOver ? '0.3' : undefined
  }

  return (
    <div
      ref={setNodeRef}
      className="text-xs font-semibold uppercase p-2 border border-dashed border-slate-500 mt-5 grid place-content-center text-slate-500 duration-100" style={style}>Soltar tarea aquí</div>
  )
}

export default DropTask