export interface Blog {
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  publishedAt: Date;
  readTime: string;
  tags: { slug: string; name: string }[];
  category: { slug: string; name: string };
  author: { id: string; name: string | null };
}
