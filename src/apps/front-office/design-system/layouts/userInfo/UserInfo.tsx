import { Avatar, Button, Group, Text } from "@mantine/core";
import { navigateTo } from "@mongez/react-router";
import { useAuth } from "apps/front-office/account/atoms/auth-atom";
import { toastSuccess } from "apps/front-office/design-system/components/Toast/Toast";
import URLS from "apps/front-office/utils/urls";
import Search from "../search/Search";
import classes from "./UserInfo.module.css";

export function UserInfo() {
  const { user, logoutSession } = useAuth();

  function logout() {
    logoutSession();
    toastSuccess("Logout successfully");
    navigateTo(URLS.auth.login);
  }

  return (
    <div className={classes.user}>
      <Search />
      <Group ml={20}>
        <Avatar
          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
          alt={user?.username || "User avatar"}
          radius="xl"
        />

        <div style={{ flex: 1 }}>
          <Text size="sm" fw={500}>
            {user?.username || "Member"}
          </Text>

          <Text c="dimmed" size="xs">
            {user?.email || ""}
          </Text>
        </div>
        <Button
          variant="subtle"
          color="dark"
          type="button"
          aria-label="Log out"
          title="Log out"
          onClick={logout}>
          <i
            className="fa-solid fa-right-from-bracket"
            style={{ fontSize: "18px" }}
            aria-hidden="true"></i>
        </Button>
      </Group>
    </div>
  );
}
