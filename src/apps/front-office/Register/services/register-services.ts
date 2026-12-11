import { ENDPOINTS } from "shared/api/endpoints";
import { fetchResource, postResource } from "shared/api/http-client";
import { UserAccount } from "shared/types/models";

const LOCAL_USERS_KEY = "app_registered_users";

function readLocalUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    return raw ? (JSON.parse(raw) as UserAccount[]) : [];
  } catch {
    return [];
  }
}

function saveLocalUser(user: UserAccount): void {
  try {
    const existing = readLocalUsers().filter(u => u.email !== user.email);
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify([...existing, user]));
  } catch {
    // Ignore storage quota errors
  }
}

export async function postUserData(data: UserAccount) {
  try {
    const created = await postResource<UserAccount, UserAccount>(
      ENDPOINTS.users.list,
      data,
      ENDPOINTS.users.list,
    );
    saveLocalUser({ ...created, password: data.password });
    return created;
  } catch {
    // Vercel json-server is read-only after deployment; persist locally so register + login flow works reliably.
    const localUser: UserAccount = {
      id: Date.now(),
      username: data.username,
      email: data.email,
      password: data.password,
    };
    saveLocalUser(localUser);
    return localUser;
  }
}

export async function getUserData(values: {
  email: string;
  password: string;
}): Promise<UserAccount[]> {
  const remoteUsers = await fetchResource<UserAccount[]>(ENDPOINTS.users.list, {
    params: {
      email: values.email.trim(),
      password: values.password,
    },
    cache: false,
  });

  if (Array.isArray(remoteUsers) && remoteUsers.length > 0) {
    return remoteUsers;
  }

  const localMatch = readLocalUsers().filter(
    u =>
      u.email.toLowerCase() === values.email.trim().toLowerCase() &&
      u.password === values.password,
  );
  return localMatch;
}
