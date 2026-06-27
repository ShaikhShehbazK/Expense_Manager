const PageHeader = ({ title, subtitle }) => (
  <div className="mb-1">
    <h1 className="text-2xl font-extrabold text-heading">{title}</h1>
    {subtitle && (
      <p className="text-sm text-muted font-medium mt-0.5">{subtitle}</p>
    )}
  </div>
);

export default PageHeader;
