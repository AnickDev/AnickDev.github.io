import "dotenv/config"
import "./src/models/index.js"
import app from "./src/app.js";
import { atualizarBanco } from "./src/config/atualizarBanco.js";

const PORT = 3333

const iniciarServidor = async () => {
    try {
        // O servidor só começa a aceitar requisições depois que o banco estiver atualizado.
        await atualizarBanco()

        app.listen(PORT, ()=>{
            console.log("Servidor iniciado em http://localhost:",PORT)
        })
    } catch (error) {
        console.log("Erro ao iniciar o servidor: ", error.message)
        process.exit(1)
    }
}

await iniciarServidor()
