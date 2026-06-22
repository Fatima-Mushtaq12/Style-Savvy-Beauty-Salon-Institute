"use client";

/**
 * Button — renders an <a> (when href) or <button>, with the champagne
 * wipe-on-hover treatment. Variants: "primary" | "ghost" | "link".
 */
export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  target,
  rel,
  onClick,
  type = "button",
  ariaLabel,
  ...rest
}) {
  if (variant === "link") {
    const Cmp = href ? "a" : "button";
    return (
      <Cmp
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`link-underline font-sans text-[0.8125rem] uppercase tracking-button ${className}`}
        {...(Cmp === "button" ? { type } : {})}
        {...rest}
      >
        {children}
      </Cmp>
    );
  }

  const cls = `btn ${variant === "ghost" ? "btn-ghost" : "btn-primary"} ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} aria-label={ariaLabel} className={cls} {...rest}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={cls} {...rest}>
      <span>{children}</span>
    </button>
  );
}
