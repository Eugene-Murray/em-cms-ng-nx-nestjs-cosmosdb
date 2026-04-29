import { ContentType } from "../enums/enums";

export interface IContent {
  contentId?: string;
  siteId: number;
  siteName: string;
  siteSection?: string;
  contentType: ContentType;
  title?: string;
  subTitle?: string;
  description?: string;
  article?: string[];
  linkToContentSite?: string;
  urlOfContent?: string;
  creator?: string;
  tags?: string[];
  createdAt?: Date;
  updatedAt?: Date;
  expireAt?: Date;

  // UI only
  articleHtml?: string;
  articleLink?: string;
}
