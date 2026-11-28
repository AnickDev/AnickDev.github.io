import { Router } from "express";
import { atualizarMidia, cadastrarMidia, deletarMidia, listarMidiaPorId, listarMidias } from "../controllers/MidiasController.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { uploadMidia } from "../middleware/upload.js";

const router = Router()

router.post("/", verifyToken, uploadMidia.single("arquivo"), cadastrarMidia);
router.get("/", verifyToken, listarMidias)
router.get("/:id", verifyToken, listarMidiaPorId)
router.patch("/:id", verifyToken, uploadMidia.single("arquivo"), atualizarMidia);
router.delete("/:id", verifyToken, deletarMidia)

export default router 