export function Footer() {
  return (
    <footer className="py-8 bg-black border-t border-white/10">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-500 text-sm font-exo">
          © {new Date().getFullYear()} Wolvex Services. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
