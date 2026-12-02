import bg from "../../assets/hawkes-1.jpg";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative py-12 px-4 flex flex-col items-center justify-center bg-cover bg-center min-h-[70vh] lg:min-h-[80vh] text-secondary"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="container max-w-4xl mx-auto text-center z-10 translate-y-22">
        <div className="space-y-6">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in-delay-1">
              {" "}
              <span className="text-primary">Natasha &</span>
              {" "}
              Colton
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
};
