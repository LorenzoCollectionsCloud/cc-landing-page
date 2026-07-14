/** Intro band for secondary pages: one h1 per page lives here. */
export function PageHero({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">
          {title}
        </h1>
        {intro && (
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-brand-800">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
