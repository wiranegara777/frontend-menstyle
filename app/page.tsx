import BannerCarousel from "./ui/banner-carousel";
import ProductSection from "./ui/product/product-section";
import { getProductsApi } from "./lib/products-api";

export default async function Home() {
  const res = await getProductsApi()
  const data = await res.json()

  const products = data?.data || []
  const reversed = [...products].reverse()

  return (
    <>
      <BannerCarousel />
      <ProductSection products={products} />
      
      <BannerCarousel reverse={true} />
      <ProductSection 
        title={'MEN STYLES'} 
        products={reversed}
      /> 
    </>
  );
}