export default function Photo({ photo, crop = false, className = "", priority = false }) {
  return (
    <div className={`vj-photo ${crop ? "vj-photo--reception" : ""} ${className}`}>
      <img src={photo.src} alt={photo.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />
    </div>
  );
}
