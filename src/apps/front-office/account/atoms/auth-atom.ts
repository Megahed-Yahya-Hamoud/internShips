import cache from "@mongez/cache";
import { atom } from "@mongez/react-atom";
import user from "apps/front-office/account/user";
import { UserAccount } from "shared/types/models";

const LOGGED_IN_USER_KEY = "loggedInUser";

export type AuthState = {
  user: UserAccount | null;
};

function sanitizeUser(account: UserAccount): UserAccount {
  return {
    id: account.id,
    username: account.username,
    email: account.email,
  };
}

function getInitialUser(): UserAccount | null {
  const cached = cache.get(LOGGED_IN_USER_KEY);
  if (cached && typeof cached === "object" && cached.email) {
    return cached as UserAccount;
  }
  return null;
}

export const authAtom = atom<AuthState>({
  key: "auth",
  default: {
    user: getInitialUser(),
  },
});

export function setLoggedInUser(account: UserAccount): UserAccount {
  const safeUser = sanitizeUser(account);
  cache.set(LOGGED_IN_USER_KEY, safeUser);
  try {
    user.login(safeUser);
  } catch {
    // Ignore if mock user payload lacks accessToken expected by @mongez/user
  }
  authAtom.update({ user: safeUser });
  return safeUser;
}

export function clearLoggedInUser(): void {
  cache.remove(LOGGED_IN_USER_KEY);
  try {
    user.logout();
  } catch {
    // Ignore cleanup errors
  }
  authAtom.update({ user: null });
}

export function isUserAuthenticated(): boolean {
  return Boolean(authAtom.get("user") || getInitialUser());
}

export function useAuth() {
  const state = authAtom.useValue();

  return {
    user: state.user,
    isAuthenticated: Boolean(state.user),
    loginSession: setLoggedInUser,
    logoutSession: clearLoggedInUser,
  };
}
