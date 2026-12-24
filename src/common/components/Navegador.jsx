import { NavLink } from "react-router"
import "./Navegador.css"

export const Navegador = () => {
    return (
        <>
            <nav>
            <ul>

                <li>
                    <NavLink to={'/'} className={(args) => {
                        return args.isActive ? 'activo' : ''
                    }} >
                        ¿Cómo funciona?
                    </NavLink>
                </li>

                <li>
                    <NavLink to={'/login'} className={(args) => {
                        return args.isActive ? 'activo' : ''
                    }} >
                        Inicia sesión
                    </NavLink>
                </li>

                <li>
                    <NavLink to={'/register'} className={(args) => {
                        return args.isActive ? 'activo' : ''
                    }} >
                        Regístrate gratis
                    </NavLink>
                </li>
            </ul>
            </nav>
        </>
    )
}
