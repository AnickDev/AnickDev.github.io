import multer from "multer";
import path from "path";
import { mkdirSync } from "fs";
import { randomUUID } from "crypto";

const criarArmazenamento = (pasta) => {
  return multer.diskStorage({
    destination: (request, file, callback) => {
      const destino = path.resolve("public/uploads", pasta);

      mkdirSync(destino, { recursive: true });

      callback(null, destino);
    },

    filename: (request, file, callback) => {
      const extensao = path.extname(file.originalname).toLowerCase();

      callback(null, `${randomUUID()}${extensao}`);
    },
  });
};

const validarArquivo = (tiposPermitidos) => {
  return (request, file, callback) => {
    if (tiposPermitidos.includes(file.mimetype)) {
      callback(null, true);
    } else {
      callback(new Error("Tipo de arquivo não permitido."));
    }
  };
};

export const uploadFotoPerfil = multer({
  storage: criarArmazenamento("usuarios"),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: validarArquivo([
    "image/jpeg",
    "image/png",
    "image/webp",
  ]),
});

export const uploadMidia = multer({
  storage: criarArmazenamento("projetos"),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: validarArquivo([
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
  ]),
});