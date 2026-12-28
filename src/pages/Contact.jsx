import { Mail } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import bg from "../../assets/nature-1.jpg";

const socials = [
  { icon: Mail, href: "mailto:colton.hawkes@fbbc.info", label: "Email" },
  { icon: FaFacebook, href: "https://www.facebook.com/profile.php?id=61596912761362", label: "Facebook" },
  { icon: FaInstagram, href: "https://www.instagram.com/hawkestomontenegro/", label: "Instagram" },
];

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline">
    {children}
  </a>
);

export const Contact = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Photo with title */}
      <div className="relative h-[50vh] lg:h-[60vh] flex items-center justify-center">
        <img
          src={bg}
          alt="Montenegro nature"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <h1 className="relative text-2xl font-bold tracking-tight text-white drop-shadow-lg mb-16 lg:mb-30">
          Contact
        </h1>
      </div>

      {/* Contact details */}
      <section className="container max-w-4xl mx-auto px-6 py-16 md:py-20 space-y-5 text-center text-base text-sm leading-8 ">
        <p>
          Click this{" "}
          <ExternalLink href="https://hawkestomontenegro.substack.com/">
            link
          </ExternalLink>{" "}
          to subscribe to our prayer letters.
        </p>

        <div className="flex justify-center items-center gap-8">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <Icon size={24} />
            </a>
          ))}
        </div>

        <p>
          Sending Church:{" "}
          <ExternalLink href="https://www.fbbc.info/">
            First Bible Baptist Church
          </ExternalLink>
          <br />
          <ExternalLink href="https://www.google.com/maps/search/?api=1&query=990+Manitou+Rd,+Hilton,+NY+14468">
            990 Manitou Rd
            <br />
            Hilton, NY 14468
          </ExternalLink>
        </p>
      </section>
    </div>
  );
};

