import Header from './components/Header';
import { getFeaturedProducts, getProducts } from "./lib/firestore/products/read_server";
import FeaturedProductsSlider from "./components/Slider";
import Collections from "./components/Collections";
import { getCollections } from "./lib/firestore/collections/read_server";
import Catagories from "./components/Categories";
import { getCategorie } from "./lib/firestore/categories/read_server";
import ProductsGridView from "./components/Products";
import CostomerReview from "./components/CostomerReview";
import { getFooterBrands } from "./lib/firestore/brands/read_server";
import FooterBrands from "./components/BrandsFooter";
import Footer from './components/Footer';


export default async function Home() {
  const [featuredProducts ,collections ,categories ,footerBrands,products ]= await Promise.all([
    getFeaturedProducts(),
    getCollections(),
    getCategorie(),
    getFooterBrands(),
    getProducts()
  ])

  
  // console.log(featuredProducts,"ppppp");
  // console.log(categories,"categories")
  // console.log(products,"products")
  // console.log(footerBrands,"brands")

  return (
    <main className="flex flex-col w-screen">
      <Header />
      <FeaturedProductsSlider  featuredProducts={featuredProducts} />  
      <Collections collections={collections} />
      <Catagories categories={categories}/>
      <ProductsGridView products={products} />
      <CostomerReview/>
      <FooterBrands footerBrands ={footerBrands} />
    <Footer/>
      
        
    </main>
  );
}
