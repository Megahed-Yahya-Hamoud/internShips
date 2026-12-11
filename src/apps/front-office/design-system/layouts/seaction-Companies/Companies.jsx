import { Box } from "@mantine/core";
import CompaniesMarquee from "apps/front-office/design-system/components/CompaniesMarquee/CompaniesMarquee";
import classes from "./Companies.module.css";

export default function Companies() {
  return (
    <div>
      <Box ta={"center"}>
        <p className={classes.title}>Top companies trust us</p>
      </Box>
      <CompaniesMarquee
        speed={80}
        gradient={true}
        containerClassName={classes.back}
        wrapperClassName={classes.up}
        trackClassName={classes.image}
      />
    </div>
  );
}
