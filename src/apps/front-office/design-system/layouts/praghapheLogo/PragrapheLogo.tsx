import classes from "./PragrapheLogo.module.css";

export default function PragrapheLogo() {
  return (
    <section className={classes.up} aria-label="Hero headline">
      <h1 className={classes.logo}>Make your career a reality for everyone</h1>
      <div className={classes.parent}>
        <p className={classes.underline}></p>
      </div>
    </section>
  );
}
