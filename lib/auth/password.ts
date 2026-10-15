import { compare, hash } from "bcryptjs";

const ROUNDS = 12;

let dummyHash: string | null = null;

export function hashPassword(password: string) {
  return hash(password, ROUNDS);
}

export async function verifyPassword(password: string, passwordHash: string | undefined) {
  const hashToCheck = passwordHash ?? (dummyHash ??= await hash("invalid-password", ROUNDS));
  const matches = await compare(password, hashToCheck);
  return Boolean(passwordHash) && matches;
}
