import { Link } from "react-router-dom";

export const OverviewSection = () => {
  return (
    <section className="bg-background text-foreground">
      <div className="container max-w-4xl mx-auto px-6 py-16 md:py-20 text-center">
        <h2 className="text-base font-semibold mb-5">
          A Little More About Us
        </h2>

        <p className="text-sm leading-8 max-w-2xl mx-auto">
          We are Colton and Natasha Hawkes, church planting missionaries to the
          country of Montenegro sent out from First Bible Baptist Church in
          Rochester, NY. We are currently on deputation raising support. If you
          are interested in learning more about us, and the work that God has
          called us to, please check out the rest of our website{" "}
          <Link to="/about" className="underline text-primary">
            here
          </Link>
          .
        </p>   

      </div>
    </section>
  );
};
