const Loader = ({ label = "Loading" }) => {
  return (
    <div className="flex items-center gap-2 text-sm text-[#2B2B2B]">
      <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#E8E3DB] border-t-[#C6A75E]" />
      <span>{label}...</span>
    </div>
  )
}

export default Loader
