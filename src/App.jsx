import { Mail, Phone } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-pink-100 font-sans">
      {/* CARD LEBAR */}
      <div className="bg-white border border-pink-200 rounded-2xl shadow-lg p-10 w-[90%] max-w-6xl text-gray-800">
        {/* HEADER */}
        <div className="flex flex-col items-center mb-10">
          <img
            src="/profile.jpg"
            alt="Profile"
            className="rounded-full border-4 border-pink-200 shadow-md mb-4"
            style={{ width: "130px", height: "130px", objectFit: "cover" }}
          />
          <h1 className="text-3xl font-bold text-gray-900">
            Mitchelly Masengi
          </h1>
          <p className="text-gray-600 text-sm">Manado, Indonesia</p>
        </div>

        {/* ISI CARD DUA KOLOM */}
        <div className="grid grid-cols-2 gap-10">
          {/* KOLOM KIRI */}
          <div className="space-y-6 text-center">
            {/* TENTANG SAYA */}
            <div>
              <h2 className="font-semibold text-pink-700 text-lg mb-2 uppercase tracking-wide">
                Tentang Saya
              </h2>
              <p className="text-sm leading-relaxed text-gray-700">
                Saya seorang pengembang web yang fokus pada React dan Tailwind CSS.
                Saya senang menciptakan tampilan modern, rapi, dan responsif yang
                memberikan pengalaman pengguna yang menyenangkan.
              </p>
            </div>

            {/* KONTAK */}
            <div>
              <h2 className="font-semibold text-pink-700 text-lg mb-2 uppercase tracking-wide">
                Kontak
              </h2>
              <div className="text-sm text-gray-800 space-y-2">
                <p className="flex items-center justify-center gap-2">
                  <Mail size={16} /> mitchelly@example.com
                </p>
                <p className="flex items-center justify-center gap-2">
                  <Phone size={16} /> +62 812-3456-7890
                </p>
              </div>
            </div>

            {/* KEAHLIAN */}
            <div>
              <h2 className="font-semibold text-pink-700 text-lg mb-2 uppercase tracking-wide">
                Keahlian
              </h2>
              <ul className="flex justify-center flex-wrap gap-3 text-sm">
                <li className="bg-pink-100 text-gray-800 rounded-md px-4 py-1.5 shadow-sm">
                  React
                </li>
                <li className="bg-pink-100 text-gray-800 rounded-md px-4 py-1.5 shadow-sm">
                  Tailwind CSS
                </li>
                <li className="bg-pink-100 text-gray-800 rounded-md px-4 py-1.5 shadow-sm">
                  JavaScript
                </li>
              </ul>
            </div>
          </div>

          {/* KOLOM KANAN */}
          <div className="space-y-6 text-center">
            {/* PENDIDIKAN */}
            <div>
              <h2 className="font-semibold text-pink-700 text-lg mb-2 uppercase tracking-wide">
                Pendidikan
              </h2>
              <div className="text-sm space-y-3">
                <div>
                  <p className="font-medium text-gray-900">S1 Informatika</p>
                  <p className="text-gray-600 text-xs">
                    Universitas Klabat (2021 - Sekarang)
                  </p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">SMA</p>
                  <p className="text-gray-600 text-xs">
                    SMA Negeri 1 Manado (2018 - 2021)
                  </p>
                </div>
              </div>
            </div>

            {/* PENGALAMAN */}
            <div>
              <h2 className="font-semibold text-pink-700 text-lg mb-2 uppercase tracking-wide">
                Pengalaman
              </h2>
              <p className="font-medium text-gray-900 text-base">
                Frontend Developer
              </p>
              <p className="text-gray-600 text-xs mb-2">
                PT Teknologi Nusantara (2024 - Sekarang)
              </p>
              <p className="text-sm text-gray-700 leading-relaxed max-w-lg mx-auto">
                Mengembangkan antarmuka website interaktif menggunakan React dan Vite,
                serta berkolaborasi dengan tim desain untuk membangun tampilan modern
                dan mudah digunakan.
              </p>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <p className="text-gray-500 text-xs text-center mt-10">
          © 2025 Mitchelly Masengi
        </p>
      </div>
    </div>
  );
}

export default App;
