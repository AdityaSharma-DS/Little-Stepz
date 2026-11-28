import { Suspense } from "react"
import { getProductsPage } from "../../lib/seo/catalogue"
import { PRODUCTS_PER_LOAD } from "../../lib/utils/catalogue-paging"
import ProductsListingView from "../../components/products/ProductsListingView"

/**
 * Fetches the first batch of the unfiltered catalogue on the server so the H1 and
 * the first product grid render into the initial HTML. The client island (below)
 * layers on filters, search, sorting and loading more as the shopper scrolls.
 * Metadata comes from the sibling layout, which also provides the Suspense
 * a Suspense boundary to prerender; it is kept here, around the listing only, so
 * it no longer covers product and category pages (see app/products/layout.tsx). 
*/
export default async function ProductsPage() {
  const { products, totalPages, total } = await getProductsPage(PRODUCTS_PER_LOAD)

  return (
    <Suspense>
      <ProductsListingView
        initialProducts={products}
        initialTotalPages={totalPages}
        initialTotal={total}
      />
    </Suspense>
  )
}
