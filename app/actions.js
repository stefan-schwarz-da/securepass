"use server";

import { createSecret, revealSecret } from "../lib/store";

export async function createSecretAction(formData) {
  const content = (formData.get("content") || "").toString().trim();
  if (!content) return { error: "Bitte ein Kennwort eingeben." };

  // Ablaufzeit: Stunden ab jetzt (0 = kein Ablauf).
  const hours = parseInt((formData.get("expiresHours") || "0").toString(), 10) || 0;
  const expiresAt =
    hours > 0 ? new Date(Date.now() + hours * 3600 * 1000).toISOString() : null;

  const { id } = await createSecret({ content, expiresAt });
  return { id };
}

export async function revealSecretAction(id) {
  return await revealSecret(id);
}
