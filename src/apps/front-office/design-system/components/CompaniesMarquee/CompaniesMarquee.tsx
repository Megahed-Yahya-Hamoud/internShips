import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import Marquee from "react-fast-marquee";
import { PARTNER_COMPANIES } from "shared/data/companies";

type CompaniesMarqueeProps = {
  speed?: number;
  gradient?: boolean;
  containerClassName?: string;
  wrapperClassName?: string;
  trackClassName?: string;
};

export default function CompaniesMarquee({
  speed = 80,
  gradient = false,
  containerClassName,
  wrapperClassName,
  trackClassName,
}: CompaniesMarqueeProps) {
  return (
    <div className={containerClassName}>
      <div className={wrapperClassName}>
        <Marquee speed={speed} gradient={gradient}>
          <div className={trackClassName}>
            {PARTNER_COMPANIES.map(company => (
              <span key={company.name}>
                <SafeImage
                  src={company.image}
                  alt={company.name}
                  width={company.width}
                  height={company.height}
                  loading="lazy"
                  style={{ objectFit: "contain" }}
                />
              </span>
            ))}
          </div>
        </Marquee>
      </div>
    </div>
  );
}
