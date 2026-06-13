/**
 * Demo seed script for mPower Platform.
 * Creates platform owner + 2 Indian SMB tenants with realistic data.
 * Run: npm run seed:demo (after prisma migrate + generate)
 */
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding mPower demo data...');

  const passwordHash = await bcrypt.hash('Demo@12345', 12);

  // Platform owner
  const owner = await prisma.user.upsert({
    where: { email: 'owner@mpower.in' },
    update: {},
    create: {
      email: 'owner@mpower.in',
      fullName: 'Platform Owner',
      passwordHash,
      isActive: true,
    },
  });

  // Tenant 1: Acme Bank India (retail support)
  const acme = await prisma.tenant.create({
    data: {
      name: 'Acme Bank India',
      slug: 'acme-bank',
      plan: 'PROFESSIONAL',
      maxAgents: 120,
      settings: { branding: { primary: '#0A4D8C' } },
    },
  });

  const acmeAdmin = await prisma.user.create({
    data: {
      email: 'admin@acme.in',
      fullName: 'Priya Sharma',
      passwordHash,
    },
  });

  await prisma.membership.create({
    data: {
      userId: acmeAdmin.id,
      tenantId: acme.id,
      roles: ['TENANT_ADMIN'],
    },
  });

  const agent1 = await prisma.user.create({
    data: { email: 'agent@acme.in', fullName: 'Rahul Verma', passwordHash },
  });

  await prisma.membership.create({
    data: { userId: agent1.id, tenantId: acme.id, roles: ['AGENT'] },
  });

  const agentProfile = await prisma.agentProfile.create({
    data: {
      tenantId: acme.id,
      userId: agent1.id,
      displayName: 'Rahul V.',
      skills: ['en_sales', 'hi_support'],
      status: 'AVAILABLE',
      maxConcurrent: 3,
    },
  });

  const queueSales = await prisma.queue.create({
    data: {
      tenantId: acme.id,
      name: 'Retail Sales - English',
      skillCodes: ['en_sales'],
      priority: 50,
    },
  });

  await prisma.queueMembership.create({
    data: { queueId: queueSales.id, agentId: agentProfile.id, priority: 10 },
  });

  // Second tenant
  const delta = await prisma.tenant.create({
    data: { name: 'Delta Airlines Support India', slug: 'delta-support', plan: 'ENTERPRISE' },
  });

  console.log('✅ Demo data seeded. Tenants: acme-bank, delta-support');
  console.log('Login: agent@acme.in / Demo@12345');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
