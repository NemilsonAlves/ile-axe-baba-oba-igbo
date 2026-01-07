const Database = require('better-sqlite3');
const bcrypt = require('bcrypt');

const db = new Database('./dev.db');

async function createUsers() {
    console.log('🌱 Criando usuários padrão...\n');

    // Limpar dados existentes
    db.prepare('DELETE FROM User').run();
    db.prepare('DELETE FROM FilhoDeSanto').run();
    console.log('✅ Dados anteriores limpos\n');

    // Gerar hashes de senha
    const adminHash = await bcrypt.hash('admin123', 10);
    const ogaHash = await bcrypt.hash('oga123', 10);
    const secretariaHash = await bcrypt.hash('secretaria123', 10);
    const membroHash = await bcrypt.hash('membro123', 10);

    // Criar usuário ADMIN
    db.prepare(`
    INSERT INTO User (id, email, name, password, role, createdAt) 
    VALUES (?, ?, ?, ?, ?, ?)
  `).run('admin001', 'admin@ileaxe.com', 'Administrador', adminHash, 'ADMIN', new Date().toISOString());
    console.log('✅ Usuário ADMIN criado: admin@ileaxe.com');

    // Criar usuário OGA
    db.prepare(`
    INSERT INTO User (id, email, name, password, role, createdAt) 
    VALUES (?, ?, ?, ?, ?, ?)
  `).run('oga001', 'oga@ileaxe.com', 'Babá Obá Igbô', ogaHash, 'OGA', new Date().toISOString());
    console.log('✅ Usuário OGA criado: oga@ileaxe.com');

    // Criar usuário SECRETARIA
    db.prepare(`
    INSERT INTO User (id, email, name, password, role, createdAt) 
    VALUES (?, ?, ?, ?, ?, ?)
  `).run('sec001', 'secretaria@ileaxe.com', 'Secretária da Casa', secretariaHash, 'SECRETARIA', new Date().toISOString());
    console.log('✅ Usuário SECRETARIA criado: secretaria@ileaxe.com\n');

    // Criar filhos de santo
    db.prepare(`
    INSERT INTO FilhoDeSanto (id, nomeCompleto, dataEntrada, cargo, status, valorMensalidade) 
    VALUES (?, ?, ?, ?, ?, ?)
  `).run('filho001', 'Maria das Graças', new Date('2020-01-15').toISOString(), 'IAO', 'ATIVO', 50.00);

    db.prepare(`
    INSERT INTO FilhoDeSanto (id, nomeCompleto, dataEntrada, cargo, status, valorMensalidade) 
    VALUES (?, ?, ?, ?, ?, ?)
  `).run('filho002', 'João da Silva', new Date('2021-03-20').toISOString(), 'ABIA', 'ATIVO', 30.00);

    db.prepare(`
    INSERT INTO FilhoDeSanto (id, nomeCompleto, dataEntrada, cargo, status, valorMensalidade) 
    VALUES (?, ?, ?, ?, ?, ?)
  `).run('filho003', 'Ana Paula Santos', new Date('2022-06-10').toISOString(), 'IAO', 'ATIVO', 50.00);

    console.log('✅ Filhos de santo criados: 3\n');

    // Criar usuários MEMBRO
    db.prepare(`
    INSERT INTO User (id, email, name, password, role, filhoId, createdAt) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('membro001', 'maria@ileaxe.com', 'Maria das Graças', membroHash, 'MEMBRO', 'filho001', new Date().toISOString());

    db.prepare(`
    INSERT INTO User (id, email, name, password, role, filhoId, createdAt) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('membro002', 'joao@ileaxe.com', 'João da Silva', membroHash, 'MEMBRO', 'filho002', new Date().toISOString());

    db.prepare(`
    INSERT INTO User (id, email, name, password, role, filhoId, createdAt) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('membro003', 'ana@ileaxe.com', 'Ana Paula Santos', membroHash, 'MEMBRO', 'filho003', new Date().toISOString());

    console.log('✅ Usuários MEMBRO criados: 3\n');

    // Verificar usuários criados
    const users = db.prepare('SELECT email, name, role FROM User').all();

    console.log('🎉 Seed concluído com sucesso!\n');
    console.log('📋 Credenciais criadas:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👑 ADMIN:');
    console.log('   Email: admin@ileaxe.com');
    console.log('   Senha: admin123');
    console.log('\n🙏 OGA (Líder Espiritual):');
    console.log('   Email: oga@ileaxe.com');
    console.log('   Senha: oga123');
    console.log('\n📝 SECRETARIA:');
    console.log('   Email: secretaria@ileaxe.com');
    console.log('   Senha: secretaria123');
    console.log('\n👥 MEMBROS:');
    console.log('   Email: maria@ileaxe.com | Senha: membro123');
    console.log('   Email: joao@ileaxe.com  | Senha: membro123');
    console.log('   Email: ana@ileaxe.com   | Senha: membro123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    db.close();
}

createUsers().catch(console.error);
