import prisma from '../../db/db.js';

interface CreateUserOptions {
  username: string;
  email: string;
  password: string;
}

export async function getUsername(username: string) {
  const existingUsername = await prisma.user.findUnique({
    where: {
      username,
    },
    select: {
      id: true,
    },
  });

  return existingUsername;
}

export async function getEmail(email: string) {
  const existingEmail = await prisma.user.findUnique({
    where: {
      email,
    },
    select: {
      id: true,
    },
  });

  return existingEmail;
}

export async function createUser({
  username,
  email,
  password,
}: CreateUserOptions) {
  const user = await prisma.user.create({
    data: {
      username,
      email,
      password,
    },
    select: {
      id: true,
      username: true,
      email: true,
    },
  });

  return user;
}
