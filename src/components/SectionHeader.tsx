export function SectionHeader({ title, subtitle, centered = false }: { title: string, subtitle?: string, centered?: boolean }) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`flex items-center gap-4 mb-4 ${centered ? 'justify-center' : ''}`}>
        <div className="h-1 w-12 bg-accent-500 rounded-full" />
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-text-muted text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
