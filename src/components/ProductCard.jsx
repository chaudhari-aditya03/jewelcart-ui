const ProductCard = ({ product }) => {
  if (!product) return null

  return (
    <article className="rounded-2xl border border-[#E8E3DB] bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-3 h-40 w-full rounded-xl bg-[#FAF7F2]" />
      <h3 className="text-base font-semibold text-[#2B2B2B]">{product.name}</h3>
      <p className="mt-1 text-sm text-[#6B6B6B]">{product.category}</p>
      <p className="mt-3 text-lg font-semibold text-[#2B2B2B]">
        ₹{product.price}
      </p>
      <button className="mt-4 w-full rounded-full bg-[#C6A75E] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#B89650] hover:shadow-lg active:scale-95">
        Add to cart
      </button>
    </article>
  )
}

export default ProductCard
