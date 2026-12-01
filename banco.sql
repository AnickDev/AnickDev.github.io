CREATE DATABASE  IF NOT EXISTS `portfoliosenai` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `portfoliosenai`;
-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: portfoliosenai
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `area_conhecimento`
--

DROP TABLE IF EXISTS `area_conhecimento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `area_conhecimento` (
  `id_area` int NOT NULL AUTO_INCREMENT,
  `nome_area` varchar(255) NOT NULL,
  `id_usuario` int NOT NULL,
  `escola` enum('SESI','SENAI') NOT NULL DEFAULT 'SESI',
  PRIMARY KEY (`id_area`),
  UNIQUE KEY `area_usuario_escola_nome_unique` (`id_usuario`,`escola`,`nome_area`),
  CONSTRAINT `area_conhecimento_id_usuario_foreign_idx` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `area_conhecimento`
--

LOCK TABLES `area_conhecimento` WRITE;
/*!40000 ALTER TABLE `area_conhecimento` DISABLE KEYS */;
INSERT INTO `area_conhecimento` VALUES (16,'CIÊNCIAS DA NATUREZA',13,'SESI'),(15,'CIÊNCIAS HUMANAS',13,'SESI'),(13,'LINGUAGENS',13,'SESI'),(14,'MATEMÁTICA',13,'SESI'),(12,'RESUMO ANUAL',13,'SENAI');
/*!40000 ALTER TABLE `area_conhecimento` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `diario_bimestral`
--

DROP TABLE IF EXISTS `diario_bimestral`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `diario_bimestral` (
  `id_diario` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int NOT NULL,
  `id_area` int NOT NULL,
  `bimestre` int NOT NULL,
  `resumo_teorico` text NOT NULL,
  `registro_atividades` varchar(255) NOT NULL,
  `reflexao_pratica` varchar(255) NOT NULL,
  `autoavaliacao` text NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `escola` enum('SESI','SENAI') NOT NULL DEFAULT 'SESI',
  PRIMARY KEY (`id_diario`),
  KEY `id_usuario` (`id_usuario`),
  KEY `id_area` (`id_area`),
  CONSTRAINT `diario_bimestral_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `diario_bimestral_ibfk_2` FOREIGN KEY (`id_area`) REFERENCES `area_conhecimento` (`id_area`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `diario_bimestral`
--

LOCK TABLES `diario_bimestral` WRITE;
/*!40000 ALTER TABLE `diario_bimestral` DISABLE KEYS */;
INSERT INTO `diario_bimestral` VALUES (5,13,12,1,'Na matéria de CODIFICAÇÃO BACKEND: trabalhei principalmente conceitos de lógica de programação, variáveis, funções e estruturas condicionais e de repetição, reforçando conhecimentos que servem de base para o desenvolvimento. Também comecei a ter o contato direto com JavaScript, Node.js e Express, explorando a organização do código, rotas e etc. As aulas envolveram explicações teóricas e atividades práticas, com pequenos projetos e desenvolvimento de funcionalidades.\n\nNa matéria de PROJETO DE FRONTEND, trabalhei principalmente com React e JavaScript, CSS e também HTML, e  no desenvolvimento de páginas e interfaces web. Aprendi a estruturar layouts, criar componentes reutilizáveis, implementar funcionalidades e desenvolver a parte visual de aplicações. Também tive contato com a integração de APIs já existentes e com conceitos de responsividade. As atividades envolveram exercícios, trabalhos individuais e em grupo, além do desenvolvimento de projetos ao longo do bimestre.','Registros de atividades ou explicações com os códigos ou conteúdos teóricos serão colocados na área de Projetos e Trabalhos.','Nas atividades de Front-end e Backend, consegui colocar em prática os conteúdos estudados, desenvolvendo interfaces e funcionalidades. Mesmo com algumas dificuldades, consegui avançar na compreensão das duas áreas dando boa base para as próximas matérias.','Durante esse período, tive algumas dificuldades, principalmente no início de Front-end e ao longo de Backend, por serem áreas que exigem bastante prática e compreensão de conceitos diferentes. Com o andamento das aulas, fui me familiarizando um pouco melhor com as tecnologias e com as funções e conseguindo acompanhar melhor as atividades mesmo não terminando ambas com conhecimento completo. Em Front-end, desenvolvi conhecimentos sobre criação e organização de interfaces, enquanto em Backend pude compreender melhor a lógica por trás do funcionamento das aplicações. Reconheço que ainda preciso praticar e aprofundar alguns conteúdos, mas considero que tive uma evolução importante e construí conhecimentos que foram úteis para os próximos projetos e matérias.','2026-12-01 00:34:17','2026-12-01 00:39:55','SENAI'),(6,13,12,2,'Na matéria de BANCO DE DADOS, trabalhei com MySQL Workbench, aprendendo a criar e organizar bancos de dados e tabelas. Estudei tipos de dados, chaves primárias e estrangeiras, relacionamentos entre tabelas e comandos SQL para inserir, consultar, atualizar e excluir informações. Também pratiquei consultas, filtros e junções (JOIN), aplicando esses conhecimentos em atividades e projetos.\n\nNa matéria de DESENVOLVIMENTO DE API\'S, aprendi a desenvolver APIs utilizando JavaScript, Node.js e Express, trabalhando com rotas, métodos HTTP e troca de informações no formato JSON. Também tive contato com a integração de APIs com bancos de dados usando MySQL e Sequelize, desenvolvendo operações CRUD, validações e testando requisições pelo Postman. Foi uma matéria que apresentou bastante dificuldade, principalmente pela quantidade de conceitos e pela necessidade de aplicar vários conhecimentos ao mesmo tempo, mas consegui acompanhar parte do conteúdo e desenvolver as atividades propostas.','Registros de atividades ou explicações com os códigos ou conteúdos teóricos serão colocados na área de Projetos e Trabalhos.','Nas atividades de Banco de Dados e Desenvolvimento de APIs, pratiquei a criação e manipulação de dados, construção de consultas, desenvolvimento de rotas, operações CRUD, validação de informações e integração entre aplicações e bancos de dados.','Durante esse período, tive experiências diferentes nas duas matérias. Em Banco de Dados, consegui acompanhar a maioria dos conteúdos e tive facilidade em boa parte das atividades, embora também tenha encontrado algumas dificuldades. Já em Desenvolvimento de APIs, senti mais dificuldade para compreender e aplicar os conceitos, principalmente por envolver várias etapas e tecnologias. Mesmo assim, procurei acompanhar as aulas, realizar as atividades que me ajudassem e desenvolver os conhecimentos necessários. Reconheço que ainda preciso praticar bastante, principalmente na parte de desenvolvimento de APIs, mas considero importante o que consegui aprender ao longo desse período.','2026-12-01 01:11:10','2026-12-01 01:11:28','SENAI'),(7,13,12,3,'Na matéria de INTERAÇÃO COM API\'S, trabalhei com o consumo de APIs externas utilizando JavaScript/React e Fetch API. Aprendi a realizar requisições HTTP, trabalhar com dados no formato JSON e utilizar recursos como Promises e async/await. Também pratiquei a integração de APIs com projetos em React, incluindo a exibição de informações recebidas de serviços externos. As atividades envolveram exercícios práticos usando o que foi apresentado e também a utilização de ferramentas como Postman.\n\nNa matéria de TESTES PARA BACKEND, aprendi a realizar testes automatizados em aplicações backend, utilizando JavaScript, Vitest e Supertest. Trabalhei com testes de requisições HTTP, verificando o funcionamento das rotas, respostas da API, códigos de status e validações de dados. Também pratiquei testes das operações CRUD, autenticação, tratamento de erros e integração com o banco de dados. O Postman também foi utilizado para testar requisições e analisar as respostas da aplicação.','Registros de atividades ou explicações com os códigos ou conteúdos teóricos serão colocados na área de Projetos e Trabalhos.','Nas atividades de Interação com APIs e Testes de Backend, pratiquei o consumo e a integração de APIs, além de testar rotas, respostas, validações e possíveis erros para verificar o funcionamento das aplicações.','Em Interação com APIs, tive dificuldades para compreender algumas requisições e trabalhar com os dados recebidos, mas consegui avançar com as atividades práticas. Em Testes de Backend, também senti dificuldade para entender a lógica dos testes automatizados e identificar o que precisava ser verificado em cada situação ou o que precisava ser colocado, como funcionava essas validações... Mesmo não tendo facilidade com todos os conteúdos, consegui acompanhar boa parte das atividades e compreender melhor a importância dos testes e da integração de APIs no desenvolvimento de aplicações.','2026-12-01 01:56:18','2026-12-01 02:09:33','SENAI'),(8,13,12,4,'Na matéria de TESTES DE FRONTEND, tive uma introdução aos conceitos de testes para frontend, retomando conhecimentos de Testes de Backend e estudando as diferenças entre os testes realizados nas duas áreas. Também foram apresentados conceitos sobre a importância dos testes automatizados e seus tipos e níveis. As aulas foram principalmente teóricas, com explicações, exemplos e exercícios, além de uma avaliação sobre os conteúdos introdutórios. Como a disciplina não teve continuidade, não chegamos a avançar para as atividades práticas.\n\nNa matéria de PROJETO DE BACKEND, desenvolvi individualmente um projeto de backend utilizando JavaScript, Node.js e Express, com integração a um banco de dados MySQL por meio do Sequelize. Trabalhei na criação de rotas, controllers, models e relacionamentos entre tabelas, além de implementar operações CRUD, validações, tratamento de erros e autenticação com JWT. Também desenvolvi o controle de acesso aos dados de cada usuário e o upload de arquivos utilizando Multer. Durante o desenvolvimento, realizei testes pelo Postman e correções para verificar o funcionamento das funcionalidades.','Registros de atividades ou explicações com os códigos ou conteúdos teóricos serão colocados na área de Projetos e Trabalhos.','Estudei conceitos de testes para frontend e desenvolvi um backend com banco de dados, autenticação, operações CRUD, controle de acesso e upload de arquivos.','Em Testes para Frontend, consegui acompanhar os conceitos apresentados, mas senti falta de continuidade nas aulas e de atividades práticas para aprofundar o conteúdo. Já no Projeto de Backend, enfrentei dificuldades em algumas implementações, mas consegui avançar pesquisando, praticando e buscando orientação quando necessário. Foi uma experiência importante para desenvolver mais autonomia e compreender melhor como as diferentes partes de um backend funcionam em conjunto.','2026-12-01 02:25:42','2026-12-01 02:25:56','SENAI');
/*!40000 ALTER TABLE `diario_bimestral` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `midia`
--

DROP TABLE IF EXISTS `midia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `midia` (
  `id_midia` int NOT NULL AUTO_INCREMENT,
  `id_projeto` int NOT NULL,
  `url_arquivo` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id_midia`),
  KEY `id_projeto` (`id_projeto`),
  CONSTRAINT `midia_ibfk_1` FOREIGN KEY (`id_projeto`) REFERENCES `projeto_trabalho` (`id_projeto`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `midia`
--

LOCK TABLES `midia` WRITE;
/*!40000 ALTER TABLE `midia` DISABLE KEYS */;
INSERT INTO `midia` VALUES (6,8,'/uploads/projetos/f73b6d00-265a-4668-9c25-9241f4c81178.png','2026-12-01 00:40:18','2026-12-01 00:40:18'),(7,8,'/uploads/projetos/2bfdfd10-7784-44d2-b1d8-4056297cfe33.png','2026-12-01 00:43:16','2026-12-01 00:43:16'),(8,8,'/uploads/projetos/c7ebfe58-fb12-4574-b7ae-a280de6407c0.png','2026-12-01 00:45:17','2026-12-01 00:45:17'),(9,9,'/uploads/projetos/46603826-c7c7-4551-9a3a-6da463d61d2f.png','2026-12-01 00:53:55','2026-12-01 00:53:55'),(10,9,'/uploads/projetos/ca12d908-1cf7-4c53-9c98-d95a095ec506.pdf','2026-12-01 00:58:58','2026-12-01 00:58:58'),(11,9,'/uploads/projetos/1c3b7082-4287-4f8d-933c-84097d5f0492.png','2026-12-01 01:00:54','2026-12-01 01:00:54'),(12,10,'/uploads/projetos/41f47d69-c42a-4d30-8b1d-e213797e58ae.png','2026-12-01 01:36:03','2026-12-01 01:36:03'),(13,10,'/uploads/projetos/561737cf-12aa-48e1-9ad0-15df006565cb.png','2026-12-01 01:38:46','2026-12-01 01:38:46'),(14,10,'/uploads/projetos/c1220885-cffa-4bf4-8aae-cbc461f56f27.png','2026-12-01 01:38:52','2026-12-01 01:38:52'),(15,10,'/uploads/projetos/ca21558c-ffc1-45cf-a7bf-b091ecf11729.png','2026-12-01 01:38:58','2026-12-01 01:38:58'),(16,10,'/uploads/projetos/430bb73f-dd6e-4e52-9384-56c88b764a6c.png','2026-12-01 01:39:05','2026-12-01 01:39:05'),(17,11,'/uploads/projetos/f4e66ffb-6b36-4a6e-9c46-2438b2cfab22.png','2026-12-01 01:43:55','2026-12-01 01:43:55'),(18,11,'/uploads/projetos/bcbfea41-960b-4039-accf-b3b7751a5410.png','2026-12-01 01:44:01','2026-12-01 01:44:01'),(19,11,'/uploads/projetos/624c96d6-ea51-4869-b7c0-d74a2afb6307.png','2026-12-01 01:44:07','2026-12-01 01:44:07'),(20,11,'/uploads/projetos/c2689a65-1fc7-4fde-9605-9e848bb92f2f.png','2026-12-01 01:44:16','2026-12-01 01:44:16'),(21,12,'/uploads/projetos/01b69042-c08e-4685-8314-b68b9033cab9.png','2026-12-01 02:11:14','2026-12-01 02:11:14'),(22,13,'/uploads/projetos/6207dbd7-09b3-4946-adba-a8faa120dcba.png','2026-12-01 02:12:01','2026-12-01 02:12:01'),(23,13,'/uploads/projetos/67a9f9b7-ea4a-443b-8e85-95af824a6eb4.png','2026-12-01 02:12:30','2026-12-01 02:12:30'),(24,13,'/uploads/projetos/9ce2268b-5d9b-4a21-96a7-253182c2d357.png','2026-12-01 02:12:56','2026-12-01 02:12:56'),(25,14,'/uploads/projetos/c0b4abe1-cf0c-47e1-a049-0b73de41c19f.pdf','2026-12-01 02:29:36','2026-12-01 02:29:36'),(26,14,'/uploads/projetos/cc7aa112-f1bf-4972-ba84-6e4fe7e8c985.pdf','2026-12-01 02:29:46','2026-12-01 02:29:46'),(27,14,'/uploads/projetos/d234d7b5-fd5d-4e48-a185-5e59c83662fa.png','2026-12-01 02:31:00','2026-12-01 02:31:00'),(28,15,'/uploads/projetos/63d2714c-880c-4357-94c9-1e362f5f60a8.png','2026-12-01 02:33:14','2026-12-01 02:33:14'),(29,15,'/uploads/projetos/db290e50-dd38-4822-a9a6-54e7197ddfec.png','2026-12-01 02:33:25','2026-12-01 02:33:25'),(30,15,'/uploads/projetos/7a695297-c6f8-4b77-a3d6-fb414cc117b3.png','2026-12-01 02:33:34','2026-12-01 02:33:34');
/*!40000 ALTER TABLE `midia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `projeto_trabalho`
--

DROP TABLE IF EXISTS `projeto_trabalho`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `projeto_trabalho` (
  `id_projeto` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int NOT NULL,
  `id_area` int NOT NULL,
  `bimestre` int NOT NULL,
  `titulo` varchar(255) NOT NULL,
  `descricao_atividades` text NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `escola` enum('SESI','SENAI') NOT NULL DEFAULT 'SESI',
  PRIMARY KEY (`id_projeto`),
  KEY `id_usuario` (`id_usuario`),
  KEY `id_area` (`id_area`),
  CONSTRAINT `projeto_trabalho_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `projeto_trabalho_ibfk_2` FOREIGN KEY (`id_area`) REFERENCES `area_conhecimento` (`id_area`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `projeto_trabalho`
--

LOCK TABLES `projeto_trabalho` WRITE;
/*!40000 ALTER TABLE `projeto_trabalho` DISABLE KEYS */;
INSERT INTO `projeto_trabalho` VALUES (8,13,12,1,'CODIFICAÇÃO BACKEND','Atividades feitas em sala para o acompanhamento da matéria.','2026-12-01 00:36:10','2026-12-01 00:46:50','SENAI'),(9,13,12,1,'PROJETO DE FRONTEND','Atividades feitas em sala para o acompanhamento da matéria.','2026-12-01 00:47:06','2026-12-01 00:47:06','SENAI'),(10,13,12,2,'BANCO DE DADOS','Atividades feitas em sala para o acompanhamento da matéria.','2026-12-01 01:35:43','2026-12-01 01:35:56','SENAI'),(11,13,12,2,'DESENVOLVIMENTO DE API\'S','Atividades feitas em sala para o acompanhamento da matéria.','2026-12-01 01:39:35','2026-12-01 01:39:35','SENAI'),(12,13,12,3,'INTERAÇÃO COM API\'S','Atividades feitas em sala para o acompanhamento da matéria.','2026-12-01 01:56:51','2026-12-01 01:56:51','SENAI'),(13,13,12,3,'TESTES PARA BACKEND','Atividades feitas em sala para o acompanhamento da matéria.','2026-12-01 02:11:36','2026-12-01 02:11:36','SENAI'),(14,13,12,4,'TESTES DE FRONTEND','Atividades feitas em sala para o acompanhamento da matéria.','2026-12-01 02:29:14','2026-12-01 02:29:14','SENAI'),(15,13,12,4,'PROJETO DE BACKEND','Atividades feitas em sala para o acompanhamento da matéria.','2026-12-01 02:31:20','2026-12-01 02:31:20','SENAI');
/*!40000 ALTER TABLE `projeto_trabalho` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reflexao_anual`
--

DROP TABLE IF EXISTS `reflexao_anual`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reflexao_anual` (
  `id_reflexao` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int NOT NULL,
  `id_area` int NOT NULL,
  `aprendizado_academico` varchar(255) NOT NULL,
  `melhorias_necessarias` varchar(255) NOT NULL,
  `conexoes_interdisciplinares` varchar(255) NOT NULL,
  `escola_pra_vida` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `escola` enum('SESI','SENAI') NOT NULL DEFAULT 'SESI',
  PRIMARY KEY (`id_reflexao`),
  KEY `id_usuario` (`id_usuario`),
  KEY `id_area` (`id_area`),
  CONSTRAINT `reflexao_anual_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `reflexao_anual_ibfk_2` FOREIGN KEY (`id_area`) REFERENCES `area_conhecimento` (`id_area`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reflexao_anual`
--

LOCK TABLES `reflexao_anual` WRITE;
/*!40000 ALTER TABLE `reflexao_anual` DISABLE KEYS */;
INSERT INTO `reflexao_anual` VALUES (4,13,12,'Ao longo do ano, ampliei meus conhecimentos em desenvolvimento web, passando pela criação de interfaces, bancos de dados, APIs e testes. Também desenvolvi um projeto Full-Stack, aplicando vários desses conteúdos em conjunto.','Preciso continuar praticando, principalmente desenvolvimento de APIs, testes automatizados e integração entre as partes de uma aplicação. Também quero ganhar mais autonomia para resolver problemas e compreender melhor cada implementação Back/Front-end.','Os conteúdos se complementaram: lógica e programação ajudaram na construção das aplicações, enquanto banco de dados, APIs e testes permitiram integrar, organizar e verificar seu funcionamento.','Aprendi que desenvolver um projeto exige paciência, organização e disposição para pesquisar e quebrar cabeça. Também percebi a importância de reconhecer dificuldades, buscar orientação e continuar tentando até encontrar soluções.','2026-12-01 02:36:11','2026-12-01 02:36:11','SENAI');
/*!40000 ALTER TABLE `reflexao_anual` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `senha` varchar(255) NOT NULL,
  `ano_letivo` int NOT NULL,
  `serie_turma` varchar(255) NOT NULL,
  `itinerario` varchar(255) NOT NULL,
  `expectativas_pessoais` varchar(255) NOT NULL,
  `foto_perfil` varchar(255) DEFAULT 'https://cdn-icons-png.flaticon.com/512/9706/9706583.png',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `usuario_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES (13,'Julio Anick','portfolio-julio@gmail.com','$2b$12$V/oIURRS2JxXGtMB3GfOi.ywTGcdIdXCVHdph8cyLPuwKnM8Q2WrW',2026,'3º D','Técnico em Informática para Internet','Viver o 3º ano do Ensino Médio junto ao técnico no SENAI foi minha fase mais transformadora e desafiadora. Este portfólio reúne essa dupla jornada e reflete minha expectativa durante este ano: unir teoria e prática com maturidade e evoluir a cada etapa.','/uploads/usuarios/accb47a3-7534-45fe-ba48-7016b2d5cbb6.jpg','2026-11-30 23:28:41','2026-11-30 23:29:11');
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-01  0:00:18
