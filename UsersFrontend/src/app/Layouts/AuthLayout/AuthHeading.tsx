function AuthHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h2
        style={{ fontFamily: 'var(--font-serif)' }}
        className="text-3xl font-bold text-foreground"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {subtitle}
      </p>
    </div>
  );
}

export default AuthHeading;
