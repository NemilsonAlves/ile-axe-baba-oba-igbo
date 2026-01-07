import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Iniciando seed do banco de dados...')

    // Limpar dados existentes (opcional)
    await prisma.user.deleteMany()
    await prisma.filhoDeSanto.deleteMany()
    console.log('✅ Dados anteriores limpos')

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

    // Criar alguns filhos de santo de exemplo
    const filho1 = await prisma.filhoDeSanto.create({
        data: {
            nomeCompleto: 'Maria das Graças',
            dataEntrada: new Date('2020-01-15'),
            cargo: 'IAO',
            status: 'ATIVO',
            valorMensalidade: 50.00
        }
    })

    const filho2 = await prisma.filhoDeSanto.create({
        data: {
            nomeCompleto: 'João da Silva',
            dataEntrada: new Date('2021-03-20'),
            cargo: 'ABIA',
            status: 'ATIVO',
            valorMensalidade: 30.00
        }
    })

    const filho3 = await prisma.filhoDeSanto.create({
        data: {
            nomeCompleto: 'Ana Paula Santos',
            dataEntrada: new Date('2022-06-10'),
            cargo: 'IAO',
            status: 'ATIVO',
            valorMensalidade: 50.00
        }
    })

    console.log('✅ Filhos de santo criados:', 3)

    // Criar usuários MEMBRO vinculados aos filhos de santo
    const membro1Password = await bcrypt.hash('membro123', 10)
    const membro1 = await prisma.user.create({
        data: {
            email: 'maria@ileaxe.com',
            name: 'Maria das Graças',
            password: membro1Password,
            role: 'MEMBRO',
            filhoId: filho1.id
        }
    })

    const membro2Password = await bcrypt.hash('membro123', 10)
    const membro2 = await prisma.user.create({
        data: {
            email: 'joao@ileaxe.com',
            name: 'João da Silva',
            password: membro2Password,
            role: 'MEMBRO',
            filhoId: filho2.id
        }
    })

    const membro3Password = await bcrypt.hash('membro123', 10)
    const membro3 = await prisma.user.create({
        data: {
            email: 'ana@ileaxe.com',
            name: 'Ana Paula Santos',
            password: membro3Password,
            role: 'MEMBRO',
            filhoId: filho3.id
        }
    })

    console.log('✅ Usuários MEMBRO criados:', 3)

    console.log('\n🎉 Seed concluído com sucesso!')
    console.log('\n📋 Credenciais criadas:')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('👑 ADMIN:')
    console.log('   Email: admin@ileaxe.com')
    console.log('   Senha: admin123')
    console.log('\n🙏 OGA (Líder Espiritual):')
    console.log('   Email: oga@ileaxe.com')
    console.log('   Senha: oga123')
    console.log('\n📝 SECRETARIA:')
    console.log('   Email: secretaria@ileaxe.com')
    console.log('   Senha: secretaria123')
    console.log('\n👥 MEMBROS:')
    console.log('   Email: maria@ileaxe.com | Senha: membro123')
    console.log('   Email: joao@ileaxe.com  | Senha: membro123')
    console.log('   Email: ana@ileaxe.com   | Senha: membro123')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
}

main()
    .catch((e) => {
        console.error('❌ Erro ao executar seed:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
