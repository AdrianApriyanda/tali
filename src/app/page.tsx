export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF7F2] p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-[#2B2B2B]">
          Tali
        </h1>

        <p className="text-gray-600 mt-2">
          Ruang Digital untuk Saling Menjaga dan Menguatkan.
        </p>

        <div className="mt-6 bg-white rounded-2xl p-4 shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205"
            className="rounded-xl"
          />

          <div className="mt-4">
            <span className="text-sm text-[#8B6F47]">
              Pernikahan
            </span>

            <h2 className="text-xl font-semibold mt-1">
              Pernikahan Putri Bapak Ahmad
            </h2>

            <p className="text-gray-600 mt-2 text-sm">
              Mohon doa dan dukungan untuk acara keluarga kami.
            </p>

            <button className="mt-4 w-full bg-[#8B6F47] text-white py-3 rounded-xl">
              Berikan Dukungan
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
