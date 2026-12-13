import { Grid } from "@mantine/core";
import { Link } from "@mongez/react-router";
import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import URLS from "apps/front-office/utils/urls";
import classes from "./Footer.module.css";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "rgb(51,51,51)",
        padding: "24px clamp(16px, 4vw, 50px)",
      }}>
      <Grid>
        <Grid.Col
          className={classes.iconImage}
          span={{ base: 12, md: 6, lg: 3 }}>
          <div>
            <div className={classes.upImage}>
              <Link to={URLS.home} aria-label="Internships Home">
                <SafeImage
                  alt="Internships"
                  className={classes.imageFooter}
                  loading="lazy"
                  src="https://images.squarespace-cdn.com/content/v1/5a6798b2b7411cbed3514c94/6044ba84-7259-4546-869c-95d8a1ff04d6/Freedom+Church+Internships.png"
                />
              </Link>
            </div>

            <p className={classes.hintFooter}>
              Connecting students and graduates with top internships, fresher
              jobs, and certified skill-building courses.
            </p>
          </div>
        </Grid.Col>
        <Grid.Col className={classes.col} span={{ base: 12, md: 6, lg: 3 }}>
          <ul className={classes.upUl}>
            <li className={classes.headerLi}>Internship by places</li>
            <li className={classes.liHover}>
              <Link to={URLS.internships}>Internships in Egypt</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.internships}>Internships in Dubai</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.internships}>Internships in England</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.internships}>Internships in India</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.internships}>Internships in Germany</Link>
            </li>
          </ul>
        </Grid.Col>
        <Grid.Col className={classes.col} span={{ base: 12, md: 6, lg: 3 }}>
          <ul className={classes.upUl}>
            <li className={classes.headerLi}>Training &amp; Courses</li>
            <li className={classes.liHover}>
              <Link to={URLS.courses}>Certification courses</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.bigCourses}>Placement guarantee courses</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.internships}>Explore internships</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.jobs}>Explore fresher jobs</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.auth.register}>Create free account</Link>
            </li>
          </ul>
        </Grid.Col>

        <Grid.Col className={classes.col} span={{ base: 12, md: 6, lg: 3 }}>
          <ul className={classes.upUl}>
            <li className={classes.headerLi}>Jobs by places</li>
            <li className={classes.liHover}>
              <Link to={URLS.jobs}>Jobs in Dubai</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.jobs}>Jobs in India</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.jobs}>Jobs in Germany</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.jobs}>Jobs in Egypt</Link>
            </li>
            <li className={classes.liHover}>
              <Link to={URLS.jobs}>Jobs in England</Link>
            </li>
          </ul>
        </Grid.Col>
      </Grid>

      <div
        style={{
          marginTop: "10px",
          height: "1px",
          backgroundColor: "rgb(255 255 255 / 0.5)",
        }}></div>

      <div className={classes.social}>
        <div
          className={classes.iconSocial}
          style={{ display: "flex", gap: "12px" }}>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram">
            <i
              style={{ fontSize: "25px", color: "aliceblue" }}
              className="fa-brands fa-instagram"
              aria-hidden="true"></i>
          </a>
          <a
            href="https://www.twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter">
            <i
              style={{ fontSize: "25px", color: "aliceblue" }}
              className="fa-brands fa-twitter"
              aria-hidden="true"></i>
          </a>

          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn">
            <i
              style={{ fontSize: "25px", color: "aliceblue" }}
              className="fa-brands fa-linkedin-in"
              aria-hidden="true"></i>
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube">
            <i
              style={{ fontSize: "25px", color: "aliceblue" }}
              className="fa-brands fa-youtube"
              aria-hidden="true"></i>
          </a>
        </div>
        <div>
          <p style={{ color: "aliceblue", marginTop: "0px" }}>
            &copy; Copyright {new Date().getFullYear()} Internships
          </p>
        </div>
      </div>
    </footer>
  );
}
