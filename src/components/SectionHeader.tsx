export function SectionHeader({
  title,
  subtitle,
  centered = false,
  inverted = false,
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
  inverted?: boolean;
}) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`flex items-center gap-4 mb-4 ${centered ? 'justify-center' : ''}`}>
        <div className="h-1 w-12 bg-accent-500 rounded-full" />
        <h2
          className={`text-3xl sm:text-4xl font-display font-bold tracking-tight ${
            inverted ? 'text-on-header' : 'text-text-main'
          }`}
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p
          className={`text-lg max-w-2xl ${centered ? 'mx-auto' : ''} ${
            inverted ? 'text-on-header-muted' : 'text-text-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
