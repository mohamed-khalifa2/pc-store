export type AdminCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imagePath: string | null;
  parentId: string | null;
  sortOrder: number;
  isPublished: boolean;
  showOnHome: boolean;
  publishedAt: string | null;
};

export type AdminCategoryOption = {
  id: string;
  name: string;
  slug: string;
  isPublished: boolean;
};
