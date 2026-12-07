import { Prisma, UserRole, UserStatus } from "@/generated/prisma/client";

export type TUserRole = UserRole;
export type TUserStatus = UserStatus;

export type TUser = Prisma.UserGetPayload<object>;

// Admin User Table
export type TAdminUser = Prisma.UserGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    phone: true;
    image: true;
    role: true;
    status: true;
    lastLoginAt: true;
    createdAt: true;
    emailVerified: true;
  };
}>;
