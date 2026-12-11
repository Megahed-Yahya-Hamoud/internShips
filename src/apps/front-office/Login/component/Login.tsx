import { Title } from "@mantine/core";
import { Form } from "@mongez/react-form";
import { Link, navigateTo } from "@mongez/react-router";
import { getUserData } from "apps/front-office/Register/services/register-services";
import { useAuth } from "apps/front-office/account/atoms/auth-atom";
import { EmailInput } from "apps/front-office/design-system/Form/EmailInput";
import { PasswordInput } from "apps/front-office/design-system/Form/PasswordInput";
import { SubmitButton } from "apps/front-office/design-system/Form/SubmitButton";
import {
  toastError,
  toastSuccess,
} from "apps/front-office/design-system/components/Toast/Toast";
import URLS from "apps/front-office/utils/urls";
import { normalizeApiError } from "shared/api/http-client";
import classes from "./Login.module.css";

export default function Login() {
  const { loginSession } = useAuth();

  function userData({ values, form }: { values: any; form: any }) {
    getUserData({
      email: values.email,
      password: values.password,
    })
      .then(users => {
        const matchedUser = Array.isArray(users) ? users[0] : users;
        if (matchedUser && matchedUser.email) {
          loginSession(matchedUser);
          toastSuccess("Login Successful");
          navigateTo(URLS.home);
        } else {
          toastError("Invalid email or password");
        }
      })
      .catch(err => {
        toastError(
          normalizeApiError(err, "Failed to log in. Please try again."),
        );
      })
      .finally(() => {
        form.submitting(false);
      });
  }

  return (
    <div className={classes.style}>
      <div>
        <Title ta="center" className={classes.title}>
          Welcome back!
        </Title>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          margin: "50px auto 0px",
          paddingBottom: "50px",
        }}>
        <Form className={classes.form} onSubmit={userData}>
          <div>
            <label className={classes.label} htmlFor="email">
              Email:
            </label>
            <br />

            <EmailInput
              id="email"
              name="email"
              placeholder="Email"
              required
              className={classes.field}
            />
          </div>
          <br />

          <div>
            <label className={classes.label} htmlFor="password">
              Password:
            </label>
            <br />
            <PasswordInput
              id="password"
              name="password"
              placeholder="Password"
              required
              className={classes.field}
            />
          </div>

          <div>
            <SubmitButton style={{ width: "100%", margin: "20px auto 5px" }}>
              Login
            </SubmitButton>
            <p
              style={{
                textAlign: "center",
                fontWeight: 500,
                marginRight: "5px",
                color: "rgb(51,51,51)",
              }}>
              Don&apos;t have an account?{" "}
              <Link
                to={URLS.auth.register}
                style={{ textDecoration: "none", color: "#00A5EC" }}>
                Register now
              </Link>
            </p>
          </div>
        </Form>
      </div>
    </div>
  );
}
