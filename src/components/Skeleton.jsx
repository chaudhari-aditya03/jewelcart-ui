const Skeleton = ({ className = "" }) => {
  return (
    <div
      className={`animate-shimmer rounded-xl bg-[#E8E3DB]/60 ${className}`}
      aria-hidden="true"
    />
  )
}

export default Skeleton
