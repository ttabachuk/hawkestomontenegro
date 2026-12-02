export const Footer = () => {
  return (
    <footer className="py-10 px-4 bg-secondary">
      <div className="text-foreground/80 container mx-auto flex flex-col items-center gap-6 text-center">
        <p>Hawkes to Montenegro &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};
