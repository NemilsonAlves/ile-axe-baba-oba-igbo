-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'OGA', 'SECRETARIA', 'MEMBRO');

-- CreateEnum
CREATE TYPE "Cargo" AS ENUM ('ABIA', 'IAO', 'OGA', 'OUTRO');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('ATIVO', 'AFASTADO');

-- CreateEnum
CREATE TYPE "HistoricoTipo" AS ENUM ('EBO', 'BUZIOS', 'FEITURA', 'OBRIGACAO', 'ATENDIMENTO', 'NOTA');

-- CreateEnum
CREATE TYPE "MensalStatus" AS ENUM ('PAGO', 'PENDENTE', 'ATRASADO');

-- CreateEnum
CREATE TYPE "PlanejamentoStatus" AS ENUM ('ABERTO', 'CONCLUIDO');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "filhoId" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FilhoDeSanto" (
    "id" TEXT NOT NULL,
    "nomeCompleto" TEXT NOT NULL,
    "dataEntrada" TIMESTAMP(3) NOT NULL,
    "cargo" "Cargo" NOT NULL,
    "status" "Status" NOT NULL,
    "valorMensalidade" DECIMAL(65,30) NOT NULL DEFAULT 0,

    CONSTRAINT "FilhoDeSanto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Historico" (
    "id" TEXT NOT NULL,
    "tipo" "HistoricoTipo" NOT NULL,
    "descricao" TEXT,
    "valor" DECIMAL(65,30),
    "data" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "filhoId" TEXT NOT NULL,

    CONSTRAINT "Historico_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ebo" (
    "id" TEXT NOT NULL,
    "totalGasto" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "valorRecebido" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "lucro" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Ebo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EboItem" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "quantidade" DECIMAL(65,30) NOT NULL,
    "valor" DECIMAL(65,30) NOT NULL,
    "eboId" TEXT NOT NULL,

    CONSTRAINT "EboItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mensalidade" (
    "id" TEXT NOT NULL,
    "mesAno" TEXT NOT NULL,
    "status" "MensalStatus" NOT NULL,
    "valor" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "filhoId" TEXT NOT NULL,
    "paidAt" TIMESTAMP(3),

    CONSTRAINT "Mensalidade_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Campanha" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "objetivo" TEXT,
    "valorMeta" DECIMAL(65,30) NOT NULL,
    "inicio" TIMESTAMP(3) NOT NULL,
    "fim" TIMESTAMP(3),
    "arrecadado" DECIMAL(65,30) NOT NULL DEFAULT 0,

    CONSTRAINT "Campanha_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Planejamento" (
    "id" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT,
    "dataPrevista" TIMESTAMP(3) NOT NULL,
    "status" "PlanejamentoStatus" NOT NULL DEFAULT 'ABERTO',
    "filhoId" TEXT NOT NULL,

    CONSTRAINT "Planejamento_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_filhoId_key" ON "User"("filhoId");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_filhoId_fkey" FOREIGN KEY ("filhoId") REFERENCES "FilhoDeSanto"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Historico" ADD CONSTRAINT "Historico_filhoId_fkey" FOREIGN KEY ("filhoId") REFERENCES "FilhoDeSanto"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EboItem" ADD CONSTRAINT "EboItem_eboId_fkey" FOREIGN KEY ("eboId") REFERENCES "Ebo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mensalidade" ADD CONSTRAINT "Mensalidade_filhoId_fkey" FOREIGN KEY ("filhoId") REFERENCES "FilhoDeSanto"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Planejamento" ADD CONSTRAINT "Planejamento_filhoId_fkey" FOREIGN KEY ("filhoId") REFERENCES "FilhoDeSanto"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
