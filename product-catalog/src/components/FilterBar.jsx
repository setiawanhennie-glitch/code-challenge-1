export default function FilterBar({ data, searchParams, setSearchParams }) {
  const category = searchParams.get('category') || '';
  const subcategory = searchParams.get('subcategory') || '';
  const brand = searchParams.get('brand') || '';

  const subCategories = category 
    ? data.subCategories.filter(s => s.categoryId === category) 
    : [];
  
  const brands = subcategory 
    ? data.brands.filter(b => b.subCategoryId === subcategory) 
    : [];

  const handleChange = (type, value) => {
    const newParams = new URLSearchParams(searchParams);
    
    if (type === 'category') {
      newParams.set('category', value);
      newParams.delete('subcategory');
      newParams.delete('brand');
    } else if (type === 'subcategory') {
      newParams.set('subcategory', value);
      newParams.delete('brand');
    } else if (type === 'brand') {
      newParams.set('brand', value);
    }
    
    setSearchParams(newParams);
  };

  const handleReset = () => {
    setSearchParams({});
  };

  return (
    // Category
    <div className="flex gap-4 items-end flex-wrap bg-gray-50 p-4 rounded-lg">
      <div>
        <label className="block text-sm font-medium">Main Category</label>
        <select 
          name="category" 
          value={category} 
          onChange={(e) => handleChange('category', e.target.value)}
          className="mt-1 border rounded p-2"
        >
          <option value="">All Categories</option>
          {data.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

    {/* Subcategory */}
      <div>
        <label className="block text-sm font-medium">Sub-Category</label>
        <select 
          name="subcategory" 
          value={subcategory} 
          onChange={(e) => handleChange('subcategory', e.target.value)}
          disabled={!category}
          className="mt-1 border rounded p-2 disabled:bg-gray-100"
        >
          <option value="">All Sub-Categories</option>
          {subCategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>

      {/* Brand */}
      <div>
        <label className="block text-sm font-medium">Brand</label>
        <select 
          name="brand" 
          value={brand} 
          onChange={(e) => handleChange('brand', e.target.value)}
          disabled={!subcategory} // Initial state constraint
          className="mt-1 border rounded p-2 disabled:bg-gray-100"
        >
          <option value="">All Brands</option>
          {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      </div>

      <button 
        onClick={handleReset}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Reset Filter
      </button>
    </div>
  );
}