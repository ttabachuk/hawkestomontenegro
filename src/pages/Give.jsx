import bg from "../../assets/nature-3.jpg";

export const Give = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Photo with title */}
      <div className="relative h-[50vh] lg:h-[60vh] flex items-center justify-center">
        <img
          src={bg}
          alt="Montenegro nature"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <h1 className="relative text-2xl font-bold tracking-tight text-white drop-shadow-lg">
          Give
        </h1>
      </div>

      {/* Giving details */}
      <section className="container max-w-4xl mx-auto px-6 py-16 md:py-20 space-y-5 text-center text-base text-sm leading-8 ">
        <p>
          Click this{" "}
          <a
            href="https://ppay.co/qrTVcD5Euqg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            link
          </a>{" "}
          to give a one-time love offering or to set up recurring giving.
        </p>

        <p>
          If you prefer to give by cash or check, you can mail your gifts to
          First Bible Baptist Church. Be sure to write your check to First Bible
          Baptist Church directly and to put “Hawkes to Montenegro” in the memo.
        </p>

        <p>
          First Bible Baptist Church
          <br />
          990 Manitou Rd
          <br />
          Hilton, NY 14468
        </p>
      </section>
    </div>
  );
};
