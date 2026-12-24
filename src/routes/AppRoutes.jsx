import { Route, Routes } from "react-router"
import { PublicLayout } from "../public/layouts/PublicLayout"
import { HomePage } from "../public/pages/HomePage"


export const AppRoutes = () => {
    return (
        <>

            <Routes>
                {/* === ZONA PÚBLICA === */}
                <Route element={<PublicLayout/>}>

                    <Route path='/' element={<HomePage/>} />
                    <Route path="/index" element={<HomePage/>}/>


                </Route>

            </Routes>

        </>
    )
}
