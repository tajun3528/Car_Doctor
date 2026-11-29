import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

type Props = { name: string; role: string; image: string };

const socials = [
  { icon: FaFacebookF, bg: "bg-[#3b5998]", label: "Facebook" },
  { icon: FaTwitter, bg: "bg-[#55acee]", label: "Twitter" },
  { icon: FaLinkedinIn, bg: "bg-[#0a66c2]", label: "LinkedIn" },
  {
    icon: FaInstagram,
    bg: "bg-gradient-to-tr from-[#f9a03f] via-[#e1306c] to-[#8a3ab9]",
    label: "Instagram",
  },
];

export default function TeamCard({ name, role, image }: Props) {
  return (
    <article className="rounded-xl border border-card-border bg-white p-[30px] text-center">
      <img src={image} alt={name} className="h-[366px] w-full rounded-lg object-cover" />
      <h3 className="mt-6 text-3xl font-bold text-dark/80">{name}</h3>
      <p className="mt-3 text-2xl font-medium text-body">{role}</p>
      <div className="mt-5 flex justify-center gap-3">
        {socials.map(({ icon: Icon, bg, label }) => (
          <a
            key={label}
            href="#"
            aria-label={label}
            className={`flex size-[50px] items-center justify-center rounded-full text-white ${bg}`}
          >
            <Icon size={20} />
          </a>
        ))}
      </div>
    </article>
  );
}
