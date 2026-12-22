const TechTags = ({ technologies }: { technologies: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {technologies.map((technology) => (
      <li key={technology} className="border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/70">
        {technology}
      </li>
    ))}
  </ul>
);

export default TechTags;
