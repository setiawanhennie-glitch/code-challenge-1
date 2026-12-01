import { useLoaderData, useSearchParams } from 'react-router-dom';
import { useMemo } from 'react';
import FilterBar from '../components/FilterBar';
import Breadcrumb from '../components/Breadcrumb';
import ProductGrid from '../components/ProductGrid';

export default function CatalogPage() {
  const data = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get('category') || '';
  const selectedSubcategory = searchParams.get('subcategory') || '';
  const selectedBrand = searchParams.get('brand') || '';

  const filteredProducts = useMemo(() => {
    return data.products.filter((product) => {
      const brand = data.brands.find((b) => b.id === product.brandId);
      const subCat = data.subCategories.find((s) => s.id === brand?.subCategoryId);
      const cat = data.categories.find((c) => c.id === subCat?.categoryId);

      if (selectedCategory && cat?.id !== selectedCategory) return false;
      if (selectedSubcategory && subCat?.id !== selectedSubcategory) return false;
      if (selectedBrand && brand?.id !== selectedBrand) return false;
      
      return true;
    });
  }, [data, selectedCategory, selectedSubcategory, selectedBrand]);

  return (
    <div className="container mx-auto p-4">
      <Breadcrumb 
        category={selectedCategory} 
        subcategory={selectedSubcategory} 
        brand={selectedBrand} 
        data={data} 
      />
      
      <FilterBar 
        data={data} 
        searchParams={searchParams} 
        setSearchParams={setSearchParams} 
      />

      <section className="mt-6">
        <ProductGrid products={filteredProducts} />
      </section>
    </div>
  );
}