const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcrypt')

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Iniciando seed do banco de dados...')

    // Limpar dados existentes (opcional)
    try {
        await prisma.user.deleteMany()
        await prisma.filhoDeSanto.deleteMany()
        console.log('✅ Dados anteriores limpos')
    } catch (e) {
        console.warn('⚠️ Erro ao limpar dados (pode ser o primeiro seed):', e.message)
    }

    // Criar usuário ADMIN
    const adminPassword = await bcrypt.hash('admin123', 10)
    const admin = await prisma.user.create({
        data: {
            email: 'admin@ileaxe.com',
            name: 'Administrador',
            password: adminPassword,
            role: 'ADMIN'
        }
    })
    console.log('✅ Usuário ADMIN criado:', admin.email)

    // Criar usuário OGA (líder espiritual)
    const ogaPassword = await bcrypt.hash('oga123', 10)
    const oga = await prisma.user.create({
        data: {
            email: 'oga@ileaxe.com',
            name: 'Babá Obá Igbô',
            password: ogaPassword,
            role: 'OGA'
        }
    })
    console.log('✅ Usuário OGA criado:', oga.email)

    // Criar usuário SECRETARIA
    const secretariaPassword = await bcrypt.hash('secretaria123', 10)
    const secretaria = await prisma.user.create({
        data: {
            email: 'secretaria@ileaxe.com',
            name: 'Secretária da Casa',
            password: secretariaPassword,
            role: 'SECRETARIA'
        }
    })
    console.log('✅ Usuário SECRETARIA criado:', secretaria.email)

    console.log('✅ Filhos de santo criados (simulado, descomente se necessário)')

    console.log('\n🎉 Seed concluído com sucesso!')
}

main()
    .catch((e) => {
        console.error('❌ Erro ao executar seed:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
