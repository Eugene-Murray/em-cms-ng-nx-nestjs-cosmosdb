import { ProductCategory } from "@em-cms/em-models";

export class Store {
  isForSale?: boolean;
  forSalePrice: number | undefined;
  productCategory: ProductCategory | undefined;
}
