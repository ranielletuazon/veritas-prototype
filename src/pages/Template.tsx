import Header from '../components/Header';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 border border-red-600">
      <Header />

      {/* Space for the fixed header */}
      <div className="md:pt-30">

        {/* Main Content Container */}
        <div className="container mx-auto px-4 border border-blue-600">
          Hello
        </div>

        <div className="container mx-auto px-4 border border-green-600">
          Hello Again
        </div>
      </div>
    </main>
  );
}