import Container from "~/components/ui/Container";

const items = [
  {
    icon: "/images/icons/calendar-clock.svg",
    label: "We are open monday-friday",
    value: "7:00 am - 9:00 pm",
  },
  {
    icon: "/images/icons/phone-chat.svg",
    label: "Have a question?",
    value: "+2546 251 2658",
  },
  {
    icon: "/images/icons/location.svg",
    label: "Need a repair? our address",
    value: "Liza Street, New York",
  },
];

export default function InfoBar() {
  return (
    <section className="py-10 lg:py-20">
      <Container>
        <div className="grid gap-10 rounded-xl bg-dark px-8 py-14 text-white md:grid-cols-3 lg:px-[90px] lg:py-[100px]">
          {items.map((it) => (
            <div key={it.value} className="flex items-center gap-4">
              <img src={it.icon} alt="" className="size-14 shrink-0" />
              <div>
                <p className="text-lg">{it.label}</p>
                <p className="mt-1 text-2xl font-bold lg:text-3xl">{it.value}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
