import Navbar from '@/components/Navbar';
import MarketsTable from '@/components/MarketsTable';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-koinbx-dark transition-colors">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MarketsTable />
      </div>
    </main>
  );
}

