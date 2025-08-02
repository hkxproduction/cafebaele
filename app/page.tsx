import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

const menuUnggulan = [
  {
    name: "Espresso Nusantara",
    detail: "Kopi hitam khas Indonesia dengan aroma kuat dan aftertaste pahit.",
    harga: "Rp20.000",
    pic: "https://placehold.co/400x250?text=Espresso+Nusantara",
  },
  {
    name: "Kopi Susu Gula Aren",
    detail: "Campuran kopi, susu segar, dan gula aren alami.",
    harga: "Rp25.000",
    pic: "https://placehold.co/400x250?text=Kopi+Susu+Gula+Aren",
  },
  {
    name: "Matcha Latte",
    detail: "Teh hijau Jepang dengan susu, creamy dan earthy.",
    harga: "Rp28.000",
    pic: "https://placehold.co/400x250?text=Matcha+Latte",
  },
  {
    name: "Roti Bakar Keju Coklat",
    detail: "Roti bakar isi keju dan coklat, cocok untuk teman ngopi.",
    harga: "Rp18.000",
    pic: "https://placehold.co/400x250?text=Roti+Bakar",
  },
  {
    name: "Croissant Telur Asin",
    detail: "Croissant gurih isi telur asin meleleh.",
    harga: "Rp22.000",
    pic: "https://placehold.co/400x250?text=Croissant+Telur+Asin",
  },
];

export default function Home() {
  return (
    <main className="bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4 bg-[url('/hero.jpg')] bg-cover bg-center">
        <h1 className="text-4xl font-bold text-white drop-shadow-md">
          Kopi Bale
        </h1>
        <p className="text-lg text-white mt-2 drop-shadow-sm">
          Rasa yang bikin betah nongkrong
        </p>
        <Link href="/menu">
          <Button className="mt-6 bg-white text-black rounded-full px-6 py-3 text-base shadow-md hover:bg-gray-200 transition">
            Lihat Menu
          </Button>
        </Link>
      </section>
      {/* Tentang Kami */}
      <section className="py-10 px-6 bg-[#fefefe] text-center md:mx-60 ">
        <h2 className="text-2xl font-semibold mb-4">Tentang Kami</h2>
        <p className="text-base leading-relaxed text-gray-600 text-justify">
          Kopi Bale adalah tempat ngopi yang bikin kamu ngerasain rasa
          tongkrongan di ujung malam. Kami menyajikan kopi lokal terbaik dengan
          nuansa klasik dan modern yang santai. Ada juga camilan homemade dan
          tempat nyaman buat kerja atau sekadar ngobrol santai sampai larut.
        </p>
      </section>

      <section className="py-10 px-4 bg-[#D6C0B3]">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Menu Unggulan
        </h2>

        <div className="grid gap-6 md:flex md:flex-wrap md:justify-center md:gap-4">
          {menuUnggulan.map((item, index) => (
            <Card key={index} className="shadow-sm overflow-hidden">
              <img
                src={item.pic}
                alt={item.name}
                className="w-full h-auto object-cover"
              />
              <CardContent className="pt-4">
                <h3 className="text-lg font-bold">{item.name}</h3>
                <p className="text-sm text-gray-700 mt-1">{item.detail}</p>
                <p className="text-sm font-semibold text-right mt-2">
                  {item.harga}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="justify-center items-center text-center px-4">
          <Link href="/menu">
            <Button className="mt-6 bg-white text-black rounded-full px-6 py-3 text-base shadow-md hover:bg-gray-200 transition">
              Lihat Menu Lainnya
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-10 px-4 md:px-10 bg-[#AB886D]">
        <h2 className="text-2xl font-semibold text-center text-white mb-6">
          Galeri
        </h2>

        {/* Mobile: Grid, MD+: Flex */}
        <div className="grid grid-cols-2 gap-3 md:flex md:flex-wrap md:justify-center md:gap-4">
          {["1", "2", "3", "4", "5", "6"].map((num) => (
            <div key={num} className="w-full md:w-[30%] lg:w-[22%]">
              <img
                src={`https://placehold.co/300x200?text=Cafe+${num}`}
                alt={`Galeri ${num}`}
                className="rounded-lg object-cover w-full h-auto shadow-md"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="py-10 px-4 bg-[#493628] text-center text-white">
        <h2 className="text-2xl font-semibold mb-4">Lokasi</h2>
        <p className="text-base text-[#D6C0B3] mb-4">Amsterdam, Netherlands</p>
        <div className="rounded-xl overflow-hidden shadow-md">
          <iframe
            title="Lokasi Cafe"
            className="w-full h-64 "
            src="https://www.google.com/maps?q=Amsterdam&output=embed"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </section>
      <section className="py-12 px-4 bg-[#4A4947] text-center">
        <h2 className="text-2xl font-bold mb-6 text-[#D8D2C2]">Hubungi Kami</h2>

        <div className="max-w-md mx-auto space-y-4 text-[#D8D2C2] text-base text-justify">
          <div className="flex items-start gap-3">
            <span className="text-[#D8D2C2] text-xl">🕒</span>
            <p>
              <strong>Jam Buka:</strong> 10.00 – 22.00 (Waktu Amsterdam)
            </p>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-[#D8D2C2] text-xl">📍</span>
            <p>
              <strong>Alamat:</strong> Amsterdam, Netherlands
            </p>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-[#D8D2C2] text-xl">📸</span>
            <p>
              <strong>Instagram:</strong>{" "}
              <a
                href="https://instagram.com/hendrksm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D8D2C2] font-medium underline hover:opacity-80"
              >
                @hendrksm
              </a>
            </p>
          </div>
        </div>

        <div className="mt-6">
          <a
            href="https://instagram.com/hendrksm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#B17457] text-white px-6 py-3 rounded-full text-base font-semibold shadow hover:bg-opacity-90 transition"
          >
            Hubungi via Instagram
          </a>
        </div>
      </section>
    </main>
  );
}
