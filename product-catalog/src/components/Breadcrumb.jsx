export default function Breadcrumb({ category, subcategory, brand, data }) {
  const catName = data.categories.find(c => c.id === category)?.name;
  const subName = data.subCategories.find(s => s.id === subcategory)?.name;
  const brandName = data.brands.find(b => b.id === brand)?.name;

  return (
    <nav className="product-breadcrumb mb-4 text-sm text-gray-600" aria-label="breadcrumb">
      <ol className="list-none p-0 inline-flex">
        <li className="flex items-center">
          <span className="font-bold text-[22px]">Product Catalog</span>
        </li>
        {catName && <li className="flex items-center mx-2">/ <span className="mx-2">{catName}</span></li>}
        {subName && <li className="flex items-center mx-2">/ <span className="mx-2">{subName}</span></li>}
        {brandName && <li className="flex items-center mx-2">/ <span className="mx-2">{brandName}</span></li>}
      </ol>
    </nav>
  );
}