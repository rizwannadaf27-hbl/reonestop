const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const INITIAL_SERVICES = [
  {
    slug: 'buying',
    name: 'Buying',
    description: 'Find, verify, and purchase residential, commercial, industrial, or land properties.',
    icon: 'Home',
    displayOrder: 1,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
  {
    slug: 'selling',
    name: 'Selling',
    description: 'List and sell your property with verified buyers and legal assistance.',
    icon: 'BadgeCheck',
    displayOrder: 2,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
  {
    slug: 'renting',
    name: 'Renting',
    description: 'Explore verified rental homes, apartments, and commercial workspaces.',
    icon: 'Key',
    displayOrder: 3,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
  {
    slug: 'leasing',
    name: 'Leasing',
    description: 'Long-term corporate leases for office, retail, and industrial facilities.',
    icon: 'Building',
    displayOrder: 4,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
  {
    slug: 'pg_sharing',
    name: 'PG/Sharing',
    description: 'Co-living spaces and paying guest accommodations for students and professionals.',
    icon: 'Users',
    displayOrder: 5,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
  {
    slug: 'maintenance',
    name: 'Maintenance',
    description: 'Complete home repair, painting, deep cleaning, electrical, and plumbing solutions.',
    icon: 'Wrench',
    displayOrder: 6,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
  {
    slug: 'inspection',
    name: 'Inspection',
    description: 'Pre-purchase physical inspection, structural auditing, and valuation reports.',
    icon: 'ClipboardCheck',
    displayOrder: 7,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
  {
    slug: 'document_drafting',
    name: 'Document Drafting',
    description: 'Custom draft rental agreements, sale deeds, MOUs, and lease contracts.',
    icon: 'FileEdit',
    displayOrder: 8,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
  {
    slug: 'documentation',
    name: 'Documentation',
    description: 'Title searches, Khata registration, encumbrance certificates, and stamp duty assistance.',
    icon: 'FileText',
    displayOrder: 9,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
  {
    slug: 'legal_reference',
    name: 'Legal Reference',
    description: 'RERA legal consultation, property dispute resolution, and advocate advisory.',
    icon: 'Scale',
    displayOrder: 10,
    isActive: true,
    showOnHome: true,
    isSystem: true,
  },
];

async function main() {
  console.log('Seeding initial 10 RE-Services...');

  for (const s of INITIAL_SERVICES) {
    await prisma.reService.upsert({
      where: { slug: s.slug },
      update: {
        name: s.name,
        description: s.description,
        icon: s.icon,
        displayOrder: s.displayOrder,
        isSystem: true,
      },
      create: s,
    });
  }

  // Ensure admin@rentahouse.in is Super Admin
  const admin = await prisma.user.findUnique({
    where: { email: 'admin@rentahouse.in' },
  });

  if (admin) {
    await prisma.user.update({
      where: { email: 'admin@rentahouse.in' },
      data: { isSuperAdmin: true, role: 'ADMIN' },
    });
    console.log('Set admin@rentahouse.in as Super Admin.');
  }

  // Create default sample groups if none exist
  const existingGroups = await prisma.userGroup.findMany();
  if (existingGroups.length === 0) {
    const buyingGroup = await prisma.userGroup.create({
      data: {
        name: 'Buying Specialists',
        description: 'Authorized team handling property acquisition, buyer requirements, and matching.',
      },
    });

    const legalGroup = await prisma.userGroup.create({
      data: {
        name: 'Legal & Documentation',
        description: 'Advocates and paralegals handling document drafting, title verification, and legal reference.',
      },
    });

    console.log('Created default user groups:', buyingGroup.name, legalGroup.name);
  }

  console.log('RE-Services seeded successfully!');
}

main().catch(console.error).finally(() => prisma.$disconnect());
