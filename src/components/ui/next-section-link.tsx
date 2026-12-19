export function NextSectionLink({ target }: { target: string }) {
  return (
    <a
      href={`#${target}`}
      aria-label="Przejdź do następnej sekcji"
      className="m-auto w-min rotate-90 px-3 py-2 font-poetsen-one text-2xl tracking-widest text-transparent [-webkit-text-stroke:2px_white] md:text-4xl"
    >
      &gt;&gt;
    </a>
  );
}
