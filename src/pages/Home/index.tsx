import { skills } from "@/data/portfolio";

const Home = () => {
  return (
    <div className="space-y-16">
      <section className="space-y-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-sage-soft px-4 py-1.5 text-xs font-medium tracking-wider text-sage-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-sage" />
          Portfolio
        </span>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Hi，鱼腥草
        </h1>
        <p className="text-base text-ink-soft sm:text-lg">
          A junior front-end developer
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-xs font-medium uppercase tracking-widest text-ink-mute">
          Skill Tags
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2">
          {skills.map((item, index) => (
            <li
              key={index}
              className="rounded-card border border-line bg-card p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
            >
              <span className="mb-3 block font-mono text-xs text-sage-deep">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed text-ink-soft">{item}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Home;
