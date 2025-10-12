import { SortOrder } from "mongoose"

type IOption={
    page?:number,
    limit?:number,
    sortBy?:string,
    sortOrder?:SortOrder
}

type IOptionResults={
    page:number,
    limit:number,
    skip:number,
    sortBy:string,
    sortOrder:SortOrder
}

const CalculatePagination=(option:IOption):IOptionResults=>{
    const page=Number(option.page||1);
    const limit=Number(option.limit||10);
    const skip=(page-1)*limit;

    const sortBy=option.sortBy||'createdAt';
    const sortOrder=option.sortOrder||'desc';

    return {
        page,
        limit,
        skip,
        sortBy,
        sortOrder
    }
}

export const PaginationHelpers={
    CalculatePagination
}