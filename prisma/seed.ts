import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const branch = await prisma.branch.upsert({
    where: { code: "MAIN" },
    update: { name: "Main Branch" },
    create: { name: "Main Branch", code: "MAIN", address: "Pakistan" }
  });

  const permissions = [
    ["dashboard.view", "View dashboard"],
    ["sales.create", "Create sales"],
    ["sales.view", "View sales"],
    ["inventory.manage", "Manage medicine inventory"],
    ["purchases.manage", "Manage purchases"],
    ["customers.manage", "Manage customers"],
    ["suppliers.manage", "Manage suppliers"],
    ["expenses.manage", "Manage expenses"],
    ["accounting.view", "View accounting"],
    ["reports.view", "View reports"],
    ["users.manage", "Manage staff and permissions"],
    ["settings.manage", "Manage application settings"]
  ];

  for (const [key, description] of permissions) {
    await prisma.permission.upsert({
      where: { key },
      update: { description },
      create: { key, description }
    });
  }

  const adminRole = await prisma.role.upsert({
    where: { name: "Administrator" },
    update: { description: "Full access to pharmacy operations" },
    create: { name: "Administrator", description: "Full access to pharmacy operations" }
  });

  const allPermissions = await prisma.permission.findMany();
  for (const permission of allPermissions) {
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: adminRole.id, permissionId: permission.id } },
      update: {},
      create: { roleId: adminRole.id, permissionId: permission.id }
    });
  }

  const email = (process.env.ADMIN_EMAIL || "admin@mypharmacy.local").toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12) {
    throw new Error("Set ADMIN_PASSWORD to a unique password of at least 12 characters before seeding.");
  }
  const passwordHash = await bcrypt.hash(password, 12);

  const admin = await prisma.user.upsert({
    where: { email },
    update: { name: process.env.ADMIN_NAME || "Pharmacy Administrator", passwordHash, status: "ACTIVE", branchId: branch.id },
    create: { name: process.env.ADMIN_NAME || "Pharmacy Administrator", email, passwordHash, branchId: branch.id }
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: admin.id, roleId: adminRole.id } },
    update: {},
    create: { userId: admin.id, roleId: adminRole.id }
  });

  const defaults = [
    ["pharmacy.name", "My Pharmacy"],
    ["currency", "PKR"],
    ["language", "en"],
    ["timezone", "Asia/Karachi"],
    ["receipt.width", "80mm"],
    ["offline.enabled", "true"]
  ];
  for (const [key, value] of defaults) {
    await prisma.setting.upsert({
      where: { branchId_key: { branchId: branch.id, key } },
      update: { value },
      create: { branchId: branch.id, key, value }
    });
  }

  console.log(`Seeded branch and administrator: ${email}`);
  console.log("Change the administrator password after first sign-in.");
}

main().finally(async () => prisma.$disconnect());