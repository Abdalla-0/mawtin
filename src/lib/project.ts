// import { TCartItem, TProduct } from "./types";

// type PriceSource = {
//   price: number;
//   discount?: number | null;
//   stock: number;
// };

// export function resolvePriceSource(
//   product: TProduct | TCartItem,
//   variantId?: string | null,
// ): PriceSource {
//   const variant =
//     product.variants?.find((v) => v.id === variantId) ??
//     product.variants?.[0] ??
//     null;

//   return (variant ?? product) as PriceSource;
// }

// export function getProductPricing(source: PriceSource) {
//   const basePrice = source.price ?? 0;
//   const discount = source.discount ?? 0;
//   const stock = source.stock ?? 0;

//   const finalPrice = Math.max(basePrice - discount, 0);

//   const discountPercentage =
//     basePrice > 0 ? Math.round((discount / basePrice) * 100) : 0;

//   return {
//     basePrice,
//     discount,
//     finalPrice,
//     discountPercentage,
//     stock,
//     hasDiscount: discount > 0,
//     hasStock: stock > 0,
//   };
// }

// export function getProductData(
//   product: TProduct | TCartItem,
//   variantId?: string | null,
// ) {
//   const source = resolvePriceSource(product, variantId);
//   return getProductPricing(source);
// }

export const parseProjectFormData = (formData: FormData) => {
  const get = (key: string) => formData.get(key);
  const getJson = (key: string) => JSON.parse((get(key) as string) || "[]");

  return {
    name: get("name") as string,
    image: get("image"),
    gallery: [],
    price: get("price"),
    listingType: get("listingType"),
    area: get("area"),
    bedrooms: get("bedrooms"),
    bathrooms: get("bathrooms"),
    parking: get("parking"),
    location: get("location") as string,
    mapUrl: get("mapUrl"),
    features: getJson("features"),
    categories: getJson("categories"),
    isFeatured: get("isFeatured") === "true",
    isPublished: get("isPublished") === "true",
    translations: getJson("translations"),
  };
};
