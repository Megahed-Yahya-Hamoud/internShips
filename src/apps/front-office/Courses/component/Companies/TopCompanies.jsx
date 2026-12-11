import CompaniesMarquee from "apps/front-office/design-system/components/CompaniesMarquee/CompaniesMarquee";
import classes from "./TopCompanies.module.css";

export default function TopCompanies() {
  return (
    <CompaniesMarquee
      speed={80}
      gradient={false}
      containerClassName={classes.back}
      wrapperClassName={classes.up}
      trackClassName={classes.image}
    />
  );
}
