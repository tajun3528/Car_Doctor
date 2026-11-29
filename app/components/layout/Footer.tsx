import { Link } from "react-router";
import { FaGoogle, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import Container from "~/components/ui/Container";

const columns = [
  {
    title: "About",
    links: [
      { label: "Home", to: "/" },
      { label: "Service", to: "/services" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Why Car Doctor", to: "/why-car-doctor" },
      { label: "About", to: "/about" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Support Center", to: "/support" },
      { label: "Feedback", to: "/feedback" },
      { label: "Accesbility", to: "/accessibility" },
    ],
  },
];

const socials = [
  { icon: FaGoogle, label: "Google" },
  { icon: FaTwitter, label: "Twitter" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaLinkedinIn, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <Container className="grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <img src="/images/logo-white.png" alt="Car Doctor" className="h-[90px] w-auto" />
          <p className="mt-6 max-w-[340px] text-lg leading-8 text-white/80">
            Edwin Diaz is a software and web technologies engineer, a life coach
            trainer who is also a serial .
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-primary"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-xl font-semibold">{col.title}</h4>
            <ul className="mt-8 space-y-4">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-lg text-white/80 transition hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </footer>
  );
}
