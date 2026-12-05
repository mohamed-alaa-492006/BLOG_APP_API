export class ApiFature {
  constructor(mongooseQuery, queryString) {
    this.mongooseQuery = mongooseQuery;
    this.queryString = queryString;
  }
  //1_pagination
  paginate() {
    let PAGE_NUMBER = Number(this.queryString.page);
    if (PAGE_NUMBER <= 0 || !PAGE_NUMBER || !Number.isInteger(PAGE_NUMBER)) {
      PAGE_NUMBER = 1;
    }
    this.PAGE_NUMBER = PAGE_NUMBER;
    const LIMIT = 5;
    const SKIP = (PAGE_NUMBER - 1) * LIMIT;
    this.mongooseQuery.skip(SKIP).limit(LIMIT);
    return this;
  }
  //2_filter
  filter() {
    let filterObj = { ...this.queryString };
    let excludedQuery = ["page", "sort", "fields", "keyword"];
    excludedQuery.forEach((elm) => {
      delete filterObj[elm];
    });
    filterObj = JSON.stringify(filterObj);
    filterObj = filterObj.replace(
      /\b(gt|gte|lt|lte)\b/g,
      (match) => `$${match}`,
    );
    filterObj = JSON.parse(filterObj);
    this.mongooseQuery.find(filterObj);
    return this;
  }
}
