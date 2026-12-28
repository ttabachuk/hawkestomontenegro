import bg from "../../assets/hawkes-1.jpg";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden py-12 px-4 flex flex-col items-center justify-center min-h-[70vh] lg:min-h-[80vh] text-secondary"
    >
      {/* blurred backdrop; large screens only */}
      <img
        src={bg}
        alt=""
        className="hidden lg:block absolute inset-0 -z-20 h-full w-full object-cover blur-2xl scale-110"
      />

      {/* main photo: cropped to fill on mobile, shown whole on desktop */}
      <img
        src={bg}
        alt="Natasha and Colton"
        className="absolute inset-0 -z-10 h-full w-full object-cover lg:object-contain"
      />

      <div className="container max-w-4xl mx-auto text-center z-10 translate-y-22">
        <div className="space-y-6">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in-delay-1">
              <span className="text-primary">Natasha &</span> Colton
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
};
