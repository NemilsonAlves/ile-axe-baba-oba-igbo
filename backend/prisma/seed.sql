-- Limpar dados existentes (Cuidado!)
TRUNCATE TABLE "User", "FilhoDeSanto" RESTART IDENTITY CASCADE;

-- Inserir Filhos de Santo
INSERT INTO "FilhoDeSanto" (id, "nomeCompleto", "dataEntrada", cargo, status, "valorMensalidade", "createdAt", "updatedAt") VALUES
('filho-1', 'Maria das Graças', '2020-01-15T00:00:00Z', 'IAO', 'ATIVO', 50.00, NOW(), NOW()),
('filho-2', 'João da Silva', '2021-03-20T00:00:00Z', 'ABIA', 'ATIVO', 30.00, NOW(), NOW()),
('filho-3', 'Ana Paula Santos', '2022-06-10T00:00:00Z', 'IAO', 'ATIVO', 50.00, NOW(), NOW());

-- Inserir Usuários
-- Senhas:
-- Admin: admin123
-- Oga: oga123
-- Secretaria: secretaria123
-- Membros: membro123

INSERT INTO "User" (id, email, name, password, role, "filhoId", "createdAt", "updatedAt") VALUES
('user-admin', 'admin@ileaxe.com', 'Administrador', '$2b$10$G2fpgjxsYCxhOplrLn.vh.I.ZO9nd8jNty0Ua4xRap.OjC6RRolw2', 'ADMIN', NULL, NOW(), NOW()),
('user-oga', 'oga@ileaxe.com', 'Babá Obá Igbô', '$2b$10$rGYmTt1W6cRlaAHKpr.FL.X0raO2.deh2sdr2WJGJ8KJQRDzVH9nu', 'OGA', NULL, NOW(), NOW()),
('user-sec', 'secretaria@ileaxe.com', 'Secretária da Casa', '$2b$10$qwRJppDKIt9ioj9oBqlkf.j4B4Ho5IKQZvsYwZV/Cm3DAIiEexOKi', 'SECRETARIA', NULL, NOW(), NOW()),
('user-mem1', 'maria@ileaxe.com', 'Maria das Graças', '$2b$10$AClabCmGDCB3x6tOyuCZw.HsG5mBjxoUF0B.MaoeJsP7E4UDI5DHK', 'MEMBRO', 'filho-1', NOW(), NOW()),
('user-mem2', 'joao@ileaxe.com', 'João da Silva', '$2b$10$AClabCmGDCB3x6tOyuCZw.HsG5mBjxoUF0B.MaoeJsP7E4UDI5DHK', 'MEMBRO', 'filho-2', NOW(), NOW()),
('user-mem3', 'ana@ileaxe.com', 'Ana Paula Santos', '$2b$10$AClabCmGDCB3x6tOyuCZw.HsG5mBjxoUF0B.MaoeJsP7E4UDI5DHK', 'MEMBRO', 'filho-3', NOW(), NOW());
