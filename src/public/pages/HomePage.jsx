import "./HomePage.css"

export const HomePage = () => {
    return (
        <>
            <section className="portada">
                
                <h1>Intercambia tu casa</h1>
                
                <p>Tu casa abre puertas a nuevos destinos. Intercambia tu hogar
                    con otras personas y disfruta de estancias gratuitas donde
                    quieras viajar.
                </p>
                
                <form className="buscador" action="">
                    <input
                        type="text"
                        placeholder="Encuentra tu destino"
                        aria-label="Encuentra tu destino"
                    />
                    <button type="submit">Buscar</button>
                </form>

                <h2>Cómo funciona</h2>
                
                <ul>
                    <li>
                        <p>Crea tu cuenta gratis. Publica tu casa y cuentanos más sobre ti.</p>
                    </li>
                     <li>
                        <p> xxxxxx.</p>
                    </li>
                     <li>
                        <p>xxxxxxxxxxx.</p>
                    </li>
                </ul>

            </section>
        </>
    )
}
