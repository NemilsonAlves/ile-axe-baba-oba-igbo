// Script para criar usuários via API
const users = [
    {
        email: 'admin@ileaxe.com',
        name: 'Administrador',
        password: 'admin123',
        role: 'ADMIN'
    },
    {
        email: 'oga@ileaxe.com',
        name: 'Babá Obá Igbô',
        password: 'oga123',
        role: 'OGA'
    },
    {
        email: 'secretaria@ileaxe.com',
        name: 'Secretária da Casa',
        password: 'secretaria123',
        role: 'SECRETARIA'
    },
    {
        email: 'maria@ileaxe.com',
        name: 'Maria das Graças',
        password: 'membro123',
        role: 'MEMBRO'
    },
    {
        email: 'joao@ileaxe.com',
        name: 'João da Silva',
        password: 'membro123',
        role: 'MEMBRO'
    },
    {
        email: 'ana@ileaxe.com',
        name: 'Ana Paula Santos',
        password: 'membro123',
        role: 'MEMBRO'
    }
];

async function createUsers() {
    console.log('🌱 Criando usuários via API...\n');

    for (const user of users) {
        try {
            const response = await fetch('http://localhost:4000/api/auth/register-member', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(user)
            });

            if (response.ok) {
                console.log(`✅ Usuário criado: ${user.email} (${user.role})`);
            } else {
                const error = await response.text();
                console.log(`⚠️  ${user.email}: ${error}`);
            }
        } catch (error) {
            console.error(`❌ Erro ao criar ${user.email}:`, error.message);
        }
    }

    console.log('\n🎉 Processo concluído!\n');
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
}

createUsers();
