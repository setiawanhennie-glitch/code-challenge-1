export default function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.length > 0 ? (
        products.map(product => (
          <div key={product.id} className="border p-4 rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="font-bold text-lg">{product.name}</h3>
            <p className="text-gray-500 text-sm mt-1">
              Rp {product.price.toLocaleString('id-ID')}
            </p>
          </div>
        ))
      ) : (
        <p className="col-span-full text-center text-gray-500">No products found.</p>
      )}
    </div>
  );
}