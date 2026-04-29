import { ContentType } from "../enums/enums";

export class CreateUpdateContentDto {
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
}
