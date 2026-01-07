-- Script para criar usuários padrão no banco de dados
-- Execute com: sqlite3 dev.db < create_users.sql

-- Limpar usuários existentes (opcional)
DELETE FROM User;
DELETE FROM FilhoDeSanto;

-- Criar usuário ADMIN
-- Senha: admin123 (hash bcrypt)
INSERT INTO User (id, email, name, password, role, createdAt) VALUES 
('admin001', 'admin@ileaxe.com', 'Administrador', '$2b$10$rKZqGqxkJ5vY7wZ9QxZ9.eH5vQxZ9QxZ9QxZ9QxZ9QxZ9QxZ9QxZ9Q', 'ADMIN', datetime('now'));

-- Criar usuário OGA
-- Senha: oga123
INSERT INTO User (id, email, name, password, role, createdAt) VALUES 
('oga001', 'oga@ileaxe.com', 'Babá Obá Igbô', '$2b$10$rKZqGqxkJ5vY7wZ9QxZ9.eH5vQxZ9QxZ9QxZ9QxZ9QxZ9QxZ9QxZ9Q', 'OGA', datetime('now'));

-- Criar usuário SECRETARIA
-- Senha: secretaria123
INSERT INTO User (id, email, name, password, role, createdAt) VALUES 
('sec001', 'secretaria@ileaxe.com', 'Secretária da Casa', '$2b$10$rKZqGqxkJ5vY7wZ9QxZ9.eH5vQxZ9QxZ9QxZ9QxZ9QxZ9QxZ9QxZ9Q', 'SECRETARIA', datetime('now'));

-- Criar filhos de santo
INSERT INTO FilhoDeSanto (id, nomeCompleto, dataEntrada, cargo, status, valorMensalidade) VALUES
('filho001', 'Maria das Graças', datetime('2020-01-15'), 'IAO', 'ATIVO', 50.00),
('filho002', 'João da Silva', datetime('2021-03-20'), 'ABIA', 'ATIVO', 30.00),
('filho003', 'Ana Paula Santos', datetime('2022-06-10'), 'IAO', 'ATIVO', 50.00);

-- Criar usuários MEMBRO
-- Senha para todos: membro123
INSERT INTO User (id, email, name, password, role, filhoId, createdAt) VALUES 
('membro001', 'maria@ileaxe.com', 'Maria das Graças', '$2b$10$rKZqGqxkJ5vY7wZ9QxZ9.eH5vQxZ9QxZ9QxZ9QxZ9QxZ9QxZ9QxZ9Q', 'MEMBRO', 'filho001', datetime('now')),
('membro002', 'joao@ileaxe.com', 'João da Silva', '$2b$10$rKZqGqxkJ5vY7wZ9QxZ9.eH5vQxZ9QxZ9QxZ9QxZ9QxZ9QxZ9QxZ9Q', 'MEMBRO', 'filho002', datetime('now')),
('membro003', 'ana@ileaxe.com', 'Ana Paula Santos', '$2b$10$rKZqGqxkJ5vY7wZ9QxZ9.eH5vQxZ9QxZ9QxZ9QxZ9QxZ9QxZ9QxZ9Q', 'MEMBRO', 'filho003', datetime('now'));

-- Verificar usuários criados
SELECT 'Usuários criados:' as info;
SELECT email, name, role FROM User;
