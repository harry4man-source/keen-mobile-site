const explicitKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim() ?? '';
const devKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY_DEV?.trim() ?? '';
const prodKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY_PROD?.trim() ?? '';

export const clerkPublishableKey = explicitKey || (import.meta.env.PROD ? prodKey : devKey);

export const hasClerkAuth = clerkPublishableKey.length > 0;

export function getUserRole(publicMetadata: Record<string, unknown> | undefined): string {
  const roleValue = publicMetadata?.role;
  return typeof roleValue === 'string' && roleValue.trim().length > 0 ? roleValue : 'standard';
}

export function formatRoleLabel(role: string): string {
  return role
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
