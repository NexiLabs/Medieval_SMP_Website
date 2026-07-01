export function sanitizeText(input: string) {
  return input
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 5000);
}

export function isValidRole(role: string) {
  return ["owner", "admin", "moderator", "builder", "member"].includes(role);
}
