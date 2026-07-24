import { Admin } from '@prisma/client';

export type AdminResponse = {
  id: number;
  noAdmin: string;
  fullName: string;
  userId: number;
  createdBy: number | null;
};

export type CreateAdminRequest = {
  noAdmin: string;
  fullName: string;
  userId: number;
};

export type UpdateAdminRequest = {
  id: number;
  fullName: string;
  noAdmin: string;
};

export function toAdminResponse(admin: Admin): AdminResponse {
  return {
    id: admin.id,
    noAdmin: admin.noAdmin,
    fullName: admin.fullName,
    userId: admin.userId,
    createdBy: admin.createdBy,
  };
}
