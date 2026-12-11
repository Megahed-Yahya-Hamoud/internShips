import { Button, Divider, Group, Text } from "@mantine/core";
import { Link, navigateTo } from "@mongez/react-router";
import { postUserData } from "apps/front-office/Register/services/register-services";
import { GoogleButton } from "apps/front-office/design-system/components/GoogleButton/GoogleButton";
import {
  toastError,
  toastSuccess,
} from "apps/front-office/design-system/components/Toast/Toast";
import URLS from "apps/front-office/utils/urls";
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik";
import { normalizeApiError } from "shared/api/http-client";
import RegisterSchema from "../../Register/component/RegisterSchema/RegisterSchema";
import classes from "./FromInCourse.module.css";

type FormValues = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const GOOGLE_OAUTH_URL =
  "https://accounts.google.com/o/oauth2/auth/oauthchooseaccount?client_id=827625755886-edpmpa7jsvq8al2v03utohjqg4j2sd3b.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Finternshala.com%2Flogin%2Fgoogle&scope=profile%20email&response_type=code&state=eyAicm9sZSIgOiAidXNlciIsICJzdWNjZXNzX3BhZ2UiIDogIi9zdHVkZW50L2Rhc2hib2FyZCIsICJ1dG1fc291cmNlIiA6ICJpc19oZWFkZXJfaG9tZXBhZ2UiICwgInV0bV9tZWRpdW0iIDogIiIsICJ1dG1fY2FtcGFpZ24iIDogIiIgfQ%2C%2C&service=lso&o2v=1&theme=glif&flowName=GeneralOAuthFlow";

export default function FromInCourse() {
  async function addUser(
    values: FormValues,
    { setSubmitting }: FormikHelpers<FormValues>,
  ) {
    try {
      await postUserData({
        username: values.username,
        email: values.email,
        password: values.password,
      });
      toastSuccess("Registration successful! Please log in.");
      navigateTo(URLS.auth.login);
    } catch (error) {
      toastError(
        normalizeApiError(error, "Registration failed. Please try again."),
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={classes.style}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          margin: "50px auto 0px",
        }}>
        <Formik
          initialValues={{
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={RegisterSchema}
          onSubmit={addUser}>
          {({ isSubmitting }) => (
            <Form className={classes.form}>
              <Group grow mb="md" mt="md">
                <GoogleButton
                  radius="xl"
                  type="button"
                  onClick={() => {
                    window.open(
                      GOOGLE_OAUTH_URL,
                      "_blank",
                      "noopener,noreferrer",
                    );
                  }}>
                  Sign in with Google
                </GoogleButton>
              </Group>
              <Divider
                label="OR"
                labelPosition="center"
                my="lg"
                color="black"
              />
              <div>
                <label className={classes.label} htmlFor="course-username">
                  Username:
                </label>
                <br />

                <Field
                  className={classes.field}
                  id="course-username"
                  type="text"
                  name="username"
                  placeholder="Username"
                />
                <ErrorMessage
                  name="username"
                  component="div"
                  className={classes.message}
                />
              </div>
              <br />
              <div>
                <label className={classes.label} htmlFor="course-email">
                  Email:
                </label>
                <br />

                <Field
                  className={classes.field}
                  id="course-email"
                  type="email"
                  name="email"
                  placeholder="Email address"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className={classes.message}
                />
              </div>
              <br />

              <div>
                <label className={classes.label} htmlFor="course-password">
                  Password:
                </label>
                <br />

                <Field
                  className={classes.field}
                  id="course-password"
                  type="password"
                  name="password"
                  placeholder="Password"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className={classes.message}
                />
              </div>
              <br />

              <div style={{ marginBottom: "-18px" }}>
                <label
                  className={classes.label}
                  htmlFor="course-confirmPassword">
                  Confirm Password:
                </label>
                <br />
                <Field
                  className={classes.field}
                  id="course-confirmPassword"
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                />
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className={classes.message}
                />
              </div>
              <br />
              <Text fz={12} mb={8}>
                By signing up, you agree to our{" "}
                <span style={{ color: "#00A5EC", fontWeight: 500 }}>
                  Terms and Conditions.
                </span>
              </Text>
              <div>
                <Button
                  style={{ width: "100%" }}
                  type="submit"
                  loading={isSubmitting}>
                  Register
                </Button>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: "-5px",
                    marginBottom: "-10px",
                  }}>
                  <p
                    style={{
                      fontWeight: 500,
                      marginRight: "5px",
                      color: "rgb(51,51,51)",
                    }}>
                    Already registered?{" "}
                  </p>
                  <Link
                    to={URLS.auth.login}
                    style={{ color: "#00A5EC", textDecoration: "none" }}>
                    Login
                  </Link>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
