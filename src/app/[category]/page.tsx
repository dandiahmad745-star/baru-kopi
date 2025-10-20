import { CategoryClientPage } from './category-client-page';

export default function CategoryPage({ params }: { params: { category: string } }) {
  return <CategoryClientPage category={params.category} />;
}
