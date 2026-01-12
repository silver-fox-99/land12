export function SmartPicture({ avif, webp, fallback, alt, className, ...rest }) {
  return (
    <picture className={className}>
      {avif && <source srcSet={avif} type="image/avif" />}
      {webp && <source srcSet={webp} type="image/webp" />}
      <img src={fallback} alt={alt} loading="lazy" {...rest} />
    </picture>
  )
}
