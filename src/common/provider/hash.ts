import * as argon from 'argon2';

export const hashPassword: (password: string) => Promise<string> = async (
  password: string,
): Promise<string> => argon.hash(password);

export const verifyPassword: (
  password: string,
  hash: string,
) => Promise<boolean> = async (
  password: string,
  hash: string,
): Promise<boolean> => argon.verify(hash, password);
