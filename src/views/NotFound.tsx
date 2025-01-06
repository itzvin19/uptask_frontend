import { Link } from "react-router-dom"

function NotFound() {
  return (
    <>
        <h1 className="font-black text-center text-4xl text-white">
            Página No Encontrada
        </h1>
        <p className="mt-10 text-center text-white">
            Tal vez quieres volver a {''}
            <Link className="text-fuchsia-500" to={'/'}>Proyectos</Link>
        </p>
    </>
  )
}

export default NotFound