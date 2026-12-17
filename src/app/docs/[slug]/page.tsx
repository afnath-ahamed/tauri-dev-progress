import { notFound } from "next/navigation";
import { sections } from "@/config/docs";
import Environment from "@/content/environment-setup/index.mdx";
import Architecture from "@/content/architecture/index.mdx";
import Implementation from "@/content/implementation/index.mdx";
import Commands from "@/content/commands/index.mdx";
import Progress from "@/content/development-progress/index.mdx";
import Troubleshooting from "@/content/troubleshooting/index.mdx";
import Release from "@/content/release-management/index.mdx";
const pages = [
  Environment,
  Architecture,
  Implementation,
  Commands,
  Progress,
  Troubleshooting,
  Release,
];
export const dynamicParams = false;
export function generateStaticParams() {
  return sections.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const section = sections.find((s) => s.slug === slug);
  return { title: section?.title, description: section?.description };
}
export default async function Doc({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = sections.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const Content = pages[index];
  return <Content />;
}
