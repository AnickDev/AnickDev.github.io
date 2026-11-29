import senaiImage from "../assets/senai.jpg";
import sesiImage from "../assets/sesi.jpg";

export const schools = {
  sesi: {
    slug: "sesi",
    escola: "SESI",
    name: "SESI",
    tagline: "Formação geral",
    image: sesiImage,
    intro:
      "Registro da base teórica, das leituras e das discussões em sala que sustentam o meu percurso escolar.",
  },
  senai: {
    slug: "senai",
    escola: "SENAI",
    name: "SENAI",
    tagline: "Formação técnica",
    image: senaiImage,
    intro:
      "Registro da prática: oficinas, processos, projetos técnicos e a leitura crítica sobre cada etapa.",
  },
};

export const schoolList = [schools.sesi, schools.senai];

export const areaSummaries = {
  Linguagens: "Português, literatura, inglês, artes e educação física.",
  Matemática: "Raciocínio lógico, álgebra, geometria e estatística.",
  "Ciências da Natureza": "Biologia, física e química.",
  "Ciências Humanas": "História, geografia, filosofia e sociologia.",
};

export const bimestres = [1, 2, 3, 4];


export const topicHints = {
  fundamentos: "Resuma os conceitos e referências estudados neste bimestre.",
  participacao: "Descreva debates, apresentações e trabalhos em grupo.",
  projetos: "Apresente as entregas e os resultados do bimestre.",
  reflexao: "O que ficou, o que mudaria e os próximos passos.",
};


export const FRASE = "Cada conquista começa por uma história";
