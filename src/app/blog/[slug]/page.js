import { notFound } from "next/navigation";
import BlogDetail from "@/components/BlogDetails/BlogDetail";
import { BLOG_DATA } from "@/utils/helper";

export function generateStaticParams() {
  return BLOG_DATA.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_DATA.find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | DKS Upholstery`,
    description: post.des,
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = BLOG_DATA.find((item) => item.slug === slug);
  if (!post) notFound();

  return <BlogDetail post={post} />;
}
