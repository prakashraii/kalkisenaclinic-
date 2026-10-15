export function safeNextPath(value: string | undefined) {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    value.startsWith("/login") ||
    value.startsWith("/register")
  ) {
    return "/account";
  }
  return value;
}
