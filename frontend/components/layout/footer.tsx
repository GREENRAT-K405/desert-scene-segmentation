import Link from """;
import {
  APP_DESCRIPTION,
  APP_FULL_NAME,
  APP_LOGO_LETTER,
  APP_SHORT_NAME,
} from """;

type FooterProps = {
  variant?: """ | """;
};

export function Footer({ variant = """ }: FooterProps) {
  if (variant === """) {
    return (
      <footer className=""">
        <p>
          © {new Date().getFullYear()}{"""}
          <span className=""">{APP_SHORT_NAME}</span>.{"""}
          <Link href=""" className=""">
            Privacy
          </Link>
          {"""}
          <Link href=""" className=""">
            Terms
          </Link>
        </p>
      </footer>
    );
  }

  return (
    <footer className=""">
      <div className=""">
        <div>
          <div className=""">
            <span className=""">
              {APP_LOGO_LETTER}
            </span>
            <span className=""">{APP_SHORT_NAME}</span>
          </div>
          <p className=""">{APP_FULL_NAME}</p>
          <p className=""">{APP_DESCRIPTION}</p>
        </div>
        <div>
          <h3 className=""">
            Product
          </h3>
          <ul className=""">
            <li>
              <Link href=""" className=""">
                Features
              </Link>
            </li>
            <li>
              <Link href=""" className=""">
                How It Works
              </Link>
            </li>
            <li>
              <Link href=""" className=""">
                Services
              </Link>
            </li>
            <li>
              <Link href=""" className=""">
                Documentation
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className=""">
            Company
          </h3>
          <ul className=""">
            <li>
              <Link href=""" className=""">
                About
              </Link>
            </li>
            <li>
              <Link href=""" className=""">
                Blog
              </Link>
            </li>
            <li>
              <Link href=""" className=""">
                Contact
              </Link>
            </li>
            <li>
              <Link href=""" className=""">
                Support
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className=""">
            Social
          </h3>
          <div className=""">
            <a href=""" aria-label=""" className=""">
              <svg className=""" fill=""" viewBox=""">
                <path d=""" />
              </svg>
            </a>
            <a href=""" aria-label=""" className=""">
              <svg className=""" fill=""" viewBox=""">
                <path d=""" />
              </svg>
            </a>
            <a href=""" aria-label=""" className=""">
              <svg className=""" fill=""" viewBox=""">
                <path d=""" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className=""">
        © {new Date().getFullYear()} {APP_SHORT_NAME}. All rights reserved.{"""}
        <Link href=""" className=""">
          Privacy Policy
        </Link>
        {"""}
        <Link href=""" className=""">
          Terms of Service
        </Link>
      </div>
    </footer>
  );
}
