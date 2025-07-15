import type { Article } from "./article"
import type { Branch } from "./branch"
import type { Change } from "./changes"
import type { Country, Region, User } from "./user"


export interface Meta {
    currentPage: number,
    perPage: number,
    total: number,
    lastPage: number,
    firstPage: number,
    firstPageUrl: string,
    lastPageUrl: string,
    nextPageUrl: string,
    previousPageUrl: string | null
}

export interface PaginatedBranchResponse {
    data: Branch[],
    meta: Meta
};
export interface PaginatedArticleResponse {
    data: Article[],
    meta: Meta
};
export interface PaginatedUsersResponse {
    data: User[],
    meta: Meta
};
export interface PaginatedRegionsResponse {
    data: Region[],
    meta: Meta
};
export interface PaginatedChangesResponse {
    data: Change[],
    meta: Meta
};
export interface PaginatedCountriesResponse {
    data: Country[],
    meta: Meta
};



