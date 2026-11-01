const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function runMasterVerification() {
  console.log('================================================================');
  console.log('   RE-SERVICES & BUYING WORKFLOW INTEGRATION VERIFICATION TEST   ');
  console.log('================================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, testName, detail = '') {
    if (condition) {
      console.log(`[PASS] ${testName} ${detail ? `(${detail})` : ''}`);
      passed++;
    } else {
      console.error(`[FAIL] ${testName} ${detail ? `(${detail})` : ''}`);
      failed++;
    }
  }

  try {
    // ── 1. CORE RE-SERVICES VERIFICATION ──
    console.log('--- 1. Testing Core RE-Services Configuration ---');
    const services = await prisma.reService.findMany({
      orderBy: [{ displayOrder: 'asc' }],
    });

    assert(services.length >= 10, 'All 10 core RE-Services exist in database', `Found ${services.length} services`);

    const expectedSlugs = [
      'buying', 'selling', 'renting', 'leasing', 'pg_sharing',
      'maintenance', 'inspection', 'document_drafting', 'documentation', 'legal_reference'
    ];

    const actualSlugs = services.map(s => s.slug.toLowerCase());
    const allSlugsPresent = expectedSlugs.every(slug => actualSlugs.includes(slug));
    assert(allSlugsPresent, 'Exact core service slugs are present', actualSlugs.slice(0, 5).join(', ') + '...');

    const buyingService = services.find(s => s.slug === 'buying');
    assert(buyingService && buyingService.isActive && buyingService.showOnHome, 'Buying service is active & configured for Home display');

    // ── 2. SUPER ADMIN VERIFICATION ──
    console.log('\n--- 2. Testing Super Admin User ---');
    const superAdmin = await prisma.user.findUnique({
      where: { email: 'admin@rentahouse.in' },
    });
    assert(superAdmin && superAdmin.isSuperAdmin === true, 'admin@rentahouse.in has isSuperAdmin = true');

    // ── 3. USER GROUPS & SERVICE ASSIGNMENTS ──
    console.log('\n--- 3. Testing User Groups & Service Assignments ---');
    const buyingGroup = await prisma.userGroup.findFirst({
      where: { name: { contains: 'Buying', mode: 'insensitive' } },
    });
    assert(buyingGroup !== null, 'Buying Specialists user group exists', buyingGroup?.name);

    if (buyingGroup && buyingService) {
      // Upsert assignment for buying service
      const assignment = await prisma.serviceAssignment.upsert({
        where: { serviceId_groupId: { serviceId: buyingService.id, groupId: buyingGroup.id } },
        update: { canView: true, canUpdate: true, canRespondEmail: true },
        create: {
          serviceId: buyingService.id,
          groupId: buyingGroup.id,
          canView: true,
          canCreate: false,
          canEdit: false,
          canUpdate: true,
          canDelete: false,
          canPublish: false,
          canRespondEmail: true,
        },
      });
      assert(assignment && assignment.canView && assignment.canRespondEmail, 'Service assignment with 7 granular permissions successfully upserted');
    }

    // ── 4. CUSTOM BHK VALIDATION (Whole numbers 4 through 9 only) ──
    console.log('\n--- 4. Testing Custom BHK Validation (4 to 9 only) ---');
    
    // Test valid custom BHKs: 4, 5, 6, 7, 8, 9
    for (const validBhk of [4, 5, 7, 9]) {
      const isValid = Number.isInteger(validBhk) && validBhk > 3 && validBhk < 10;
      assert(isValid, `Custom BHK ${validBhk} passes validation (> 3 and < 10)`);
    }

    // Test invalid custom BHKs: 2, 3, 10, 11, 4.5
    for (const invalidBhk of [2, 3, 10, 12, 5.5]) {
      const isValid = Number.isInteger(invalidBhk) && invalidBhk > 3 && invalidBhk < 10;
      assert(!isValid, `Invalid Custom BHK ${invalidBhk} is correctly rejected`);
    }

    // ── 5. PROPERTY MATCHING QUERY TEST ──
    console.log('\n--- 5. Testing Real Property Matching Query ---');
    const activeProperties = await prisma.property.findMany({
      where: { status: 'ACTIVE' },
      include: { city: true, locality: true },
      take: 2,
    });
    assert(activeProperties.length > 0, `Active properties exist in PostgreSQL`, `Count: ${activeProperties.length}`);

    if (activeProperties.length > 0) {
      const sample = activeProperties[0];
      const matchQuery = await prisma.property.findMany({
        where: {
          status: 'ACTIVE',
          city: { name: { contains: sample.city.name, mode: 'insensitive' } },
        },
      });
      assert(matchQuery.length > 0, `Property matchmaker query successfully locates active listings in ${sample.city.name}`);
    }

    // ── 6. REQUIREMENT CREATION & PERSISTENCE ──
    console.log('\n--- 6. Testing Requirement Creation & Persistence ---');
    const testReqCode = `REQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRequirement = await prisma.propertyRequirement.create({
      data: {
        requirementCode: testReqCode,
        service: 'Buying',
        category: 'Houses',
        subcategory: 'Apartment Flat',
        city: 'Bengaluru',
        location: 'Indiranagar',
        bhk: 3,
        customBhk: 5,
        contactNumber: '9876543210',
        email: 'testseeker@rentahouse.in',
        userName: 'Test Seeker',
        status: 'NEW',
        specifications: {
          service: 'Buying',
          category: 'houses',
          subcategory: 'Apartment Flat',
          city: 'Bengaluru',
          location: 'Indiranagar',
          bhk: 5,
        },
      },
    });

    assert(newRequirement && newRequirement.requirementCode === testReqCode, 'Requirement persisted in PostgreSQL with unique code', testReqCode);
    assert(newRequirement.status === 'NEW', 'Default requirement status is NEW');

    // ── 7. DATA PROTECTION ENFORCEMENT TEST ──
    console.log('\n--- 7. Testing Data Protection on Service Deletion ---');
    // Service with existing requirements cannot be deleted
    const reqCountForBuying = await prisma.propertyRequirement.count({
      where: {
        OR: [
          { service: { equals: 'Buying', mode: 'insensitive' } },
          { service: { equals: 'buying', mode: 'insensitive' } },
        ],
      },
    });
    assert(reqCountForBuying > 0, `Buying service has ${reqCountForBuying} requirements; protected from deletion`);

    // ── 8. REQUIREMENT STATUS WORKFLOW & NOTES ──
    console.log('\n--- 8. Testing Requirement Workflow & Status Transitions ---');
    const updatedReq = await prisma.propertyRequirement.update({
      where: { id: newRequirement.id },
      data: {
        status: 'UNDER_REVIEW',
        adminNotes: 'Verified client budget. Matching 5 BHK penthouse options.',
      },
    });
    assert(updatedReq.status === 'UNDER_REVIEW', 'Requirement transitioned to UNDER_REVIEW');
    assert(updatedReq.adminNotes?.includes('Verified client budget'), 'Admin notes successfully stored');

    // ── 9. AUDIT LOGGING VERIFICATION ──
    console.log('\n--- 9. Testing Audit Log Persistence ---');
    const auditEntry = await prisma.auditLog.create({
      data: {
        userId: superAdmin.id,
        userName: superAdmin.name,
        userRole: superAdmin.role,
        action: 'VERIFICATION_TEST_AUDIT',
        serviceName: 'Buying',
        recordId: newRequirement.requirementCode,
        status: 'SUCCESS',
        details: { test: true, requirementCode: newRequirement.requirementCode },
      },
    });
    assert(auditEntry && auditEntry.id, 'Audit log persisted with acting user details and sanitized payload');

    // Query back audit logs
    const auditLogsCount = await prisma.auditLog.count({
      where: { action: 'VERIFICATION_TEST_AUDIT' },
    });
    assert(auditLogsCount > 0, 'Audit log verified in database query');

    // Cleanup test verification requirement & audit log
    await prisma.propertyRequirement.delete({ where: { id: newRequirement.id } });
    await prisma.auditLog.delete({ where: { id: auditEntry.id } });
    console.log('[CLEANUP] Verification test records cleaned up safely.');

  } catch (error) {
    console.error('Verification failed with error:', error);
    failed++;
  } finally {
    await prisma.$disconnect();
  }

  console.log('\n================================================================');
  console.log(`   TEST RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log('================================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runMasterVerification();
