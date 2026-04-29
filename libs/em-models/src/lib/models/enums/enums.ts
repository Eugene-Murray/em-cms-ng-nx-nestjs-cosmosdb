export enum Side {
  Buy,
  Sell,
}

export enum Status {
  Active,
  Canceled,
}

export enum EventStatus {
  Error,
  Success,
}

export enum ContentType {
  Image = "Image",
  Video = "Video",
  Blog = "Blog",
  Other = "Other"
}

export enum SiteType {
  Portfolio = "Portfolio",
  Business = "Business",
  Finance = "Finance",
  Travel = "Travel",
  Blog = "Blog",
  Store = "Store",
  Other = "Other"
}

export enum ProductCategory {
  ArtWork = "ArtWork",
  Course = "Course",
  Printable = "Printable",
  Other = "Other"
}


export enum RotateDuration {
  Hourly,
  Daily,
  Weekly,
  Monthly
}

export enum UserRoles {
  RootAdmin,
  Admin,
  ContentCreator,
  FreeUser,
  PaidUser
}
