import { MessageStatus, Prisma } from "@/generated/prisma/client";

export type TMessageStatus = MessageStatus;

export type TContact = Prisma.ContactGetPayload<object>;

export type TAdminContact = Omit<TContact, "createdAt"> & {
  createdAt: Date | string;
};
