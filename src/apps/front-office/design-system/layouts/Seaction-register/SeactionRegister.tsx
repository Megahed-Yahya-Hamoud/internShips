import { Link } from "@mongez/react-router";
import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import URLS from "apps/front-office/utils/urls";
import classes from "./SeactionRegister.module.css";

const GOOGLE_OAUTH_URL =
  "https://accounts.google.com/o/oauth2/auth/oauthchooseaccount?client_id=827625755886-edpmpa7jsvq8al2v03utohjqg4j2sd3b.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Finternshala.com%2Flogin%2Fgoogle&scope=profile%20email&response_type=code&state=eyAicm9sZSIgOiAidXNlciIsICJzdWNjZXNzX3BhZ2UiIDogIi9zdHVkZW50L2Rhc2hib2FyZCIsICJ1dG1fc291cmNlIiA6ICIiICwgInV0bV9tZWRpdW0iIDogIiIsICJ1dG1fY2FtcGFpZ24iIDogIiIgfQ%2C%2C&service=lso&o2v=1&theme=glif&flowName=GeneralOAuthFlow";

export default function SeactionRegister() {
  return (
    <section className={classes.up} aria-label="Call to action">
      <div className={classes.container}>
        <div>
          <p className={classes.empower}>
            Empower your career with Internships today
          </p>
        </div>
        <div className={classes.buts}>
          <div>
            <a
              href={GOOGLE_OAUTH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={classes.butGoogle}>
              <SafeImage
                src="https://internshala.com/static/images/login/google_logo_24.svg"
                alt="Google"
                width={"24px"}
                height={"24px"}
              />{" "}
              Continue with Google
            </a>
          </div>
          <div>
            <Link to={URLS.auth.register} className={classes.register}>
              Register now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
