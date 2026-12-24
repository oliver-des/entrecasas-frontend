import { Link, Outlet } from "react-router"
import { Navegador } from "../../common/components/Navegador"
import "./PublicLayout.css"

export const PublicLayout = () => {
    return (
        <>

            <header>
                <Link to="/">EntreCasas</Link>
                <Navegador/>
            </header>


            <main>
              <Outlet/>
            </main>


            <footer>
                © EntreCasas
            </footer>

        </>
    )
}
