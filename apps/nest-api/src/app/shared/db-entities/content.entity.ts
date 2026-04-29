import { Store } from "./store.entity";
import { ContentType } from "@em-cms/em-models";

export class Content {
  contentId?: string;
  siteId: string | undefined;
  siteName: string | undefined;
  siteSection?: string;
  contentType: ContentType | undefined;
  title?: string;
  subTitle?: string;
  description?: string;
  article?: string[];
  linkToContentSite?: string;
  urlOfContent?: string;
  creator?: string;
  tags?: string[];
  workCreationDate?: Date;
  store?: Store;
  createdAt?: Date;
  updatedAt?: Date;
  expireAt?: Date;

  constructor(partial: Partial<Content>) {
    Object.assign(this, partial);
  }
}
