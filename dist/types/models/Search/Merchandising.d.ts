import { ContentType } from './ContentType';
import { Result } from './Result';
import { BannerTrigger } from './Trigger';
export declare class FeaturedItems {
    Items: FeaturedItem[];
    constructor(init: FeaturedItems);
}
export declare class Merchandising {
    Items: MerchandisingItem[];
    constructor(init: Merchandising);
}
export declare class PageContentItem {
    Zone: string;
    ContentType: ContentType;
    ImageUrl: string;
    AltTag: string;
    ForwardUrl: string;
    Output: any;
    WidgetArgs: string;
    Title: string;
    Name: string;
    DateFrom: string;
    DateTo: string;
    IsMobile: boolean;
    MobileContentType: string;
    MobileImageUrl: string;
    MobileOutput: string;
    MobileWidgetArgs: string;
    IsTrackingEnabled: boolean;
    MobileIsTrackingEnabled?: boolean;
    FeaturedItems: Result[];
    Items: Result[];
    Target: string;
    MobileTarget: string;
    MobileAltTag: string;
    MobileForwardUrl: string;
    MobileWidth: string;
    MobileHeight: string;
    Trigger: BannerTrigger;
    BannerId: number;
    CampaignId: number;
    ImageTitle: string;
    constructor(init: PageContentItem);
}
export declare class FeaturedItem extends PageContentItem {
    Items: Result[];
    constructor(init: FeaturedItem);
}
export declare class MerchandisingItem extends PageContentItem {
    constructor(init: MerchandisingItem);
}
