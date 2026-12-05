import StoreHeader from './StoreHeader';

const StoreLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <StoreHeader />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2024 ShopAdmin Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default StoreLayout;
