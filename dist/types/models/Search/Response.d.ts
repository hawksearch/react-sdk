import { Pagination } from './Pagination';
import { Result } from './Result';
import { Sorting } from './Sorting';
import { Selections } from './Selections';
import { Facet } from '../Facets';
import { Merchandising, FeaturedItems } from './Merchandising';
import { PageContent } from './PageContent';
export declare class Response {
    /** Indicates if request was successful. */
    Success: boolean;
    /** Summary of pagination details and a set of pagination options. */
    Pagination: Pagination;
    /**
     * The Keyword value that was sent to Hawksearch in the request. If no Keyword was set in the
     * request, the value will be empty.
     */
    Keyword: string;
    /**
     * If this is populated, it indicates that the Keyword value returned 0 results, but the results
     * in this response are from this AdjustedKeyword.  A message should be displayed to the user
     * informing them that their search was corrected to this string.
     *
     * This is the result of Auto Correct, which is configured in the Workbench > Keyword Search >
     * Did You Mean.
     */
    AdjustedKeyword?: string;
    /** An entry in the array for each item returned in search results. */
    Results: Result[];
    Facets: Facet[];
    /**
     * Will contain an entry for each facet that has one or more selections. Will be empty if no facet
     * selections have been made.
     */
    Selections: Selections;
    Sorting: Sorting;
    /**
     * If any strings are returned in the array, they should be displayed to the user as suggested
     * search terms.
     *
     * This is the result of Did You Mean, which is configured in the Workbench > Keyword Search >
     * Did You Mean.
     */
    DidYouMean: string[];
    /**
     * Merchandising can be placed by using Campaigns in the Hawksearch Workbench. The Campaign will
     * determine if the content should appear and in what zone.
     */
    Merchandising: Merchandising;
    FeaturedItems: FeaturedItems;
    SearchDuration: number;
    DocExplain?: string;
    /**
     * Properties that gets populated when user requests landing page related results
     *
     */
    Breadcrumb: string;
    CustomHtml: string;
    HeaderTitle: string;
    MetaDescription: string;
    MetaKeywords: string;
    MetaRobots: string;
    Name: string;
    Next: string;
    Prev: string;
    PageHeading: string;
    PageContent: PageContent[];
    RelCanonical: string;
    PageLayoutId: number;
    TrackingId: string;
    VisitorTargets: Array<{
        Id: number;
        Name: string;
    }>;
    Redirect: {
        Location?: string;
        Target?: string;
    };
    constructor(init: Response);
}
