export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <p className="text-sm font-semibold text-gray-700">
              Conecta ECA
            </p>
            <p className="text-xs text-gray-500">
              Conscientização sobre os direitos da criança e do adolescente
            </p>
          </div>
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Conecta ECA.
          </p>
        </div>
      </div>
    </footer>
  );
}
