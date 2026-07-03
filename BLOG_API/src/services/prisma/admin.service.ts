import prisma from '../../db/db.js';
interface GetAdminOptions {
  id?: number;
  email?: string;
}

export function getAdmin(options: GetAdminOptions) {
  const admin = prisma.admin.findUnique({
    where: { id: options.id, email: options.email },
  });

  return admin;
}
