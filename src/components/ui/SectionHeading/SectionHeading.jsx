function SectionHeading({
  eyebrow,
  title,
  description,
  level = 2,
  center = false,
  className = "",
}) {
  const Heading = `h${level}`;
  const classes = `section-head ${center ? "section-head--center" : ""} ${className}`.trim();

  return (
    <div className={classes}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  );
}

export default SectionHeading;
