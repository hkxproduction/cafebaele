import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const semuaMenu = [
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
  // Tambahan 10 menu dummy
  {
    name: "Americano Hangat",
    detail: "Kopi hitam klasik tanpa gula, dengan aroma khas roasted beans.",
    harga: "Rp18.000",
    pic: "https://placehold.co/400x250?text=Americano+Hangat",
  },
  {
    name: "Cappuccino Art",
    detail: "Kopi susu dengan foam lembut dan latte art estetik.",
    harga: "Rp26.000",
    pic: "https://placehold.co/400x250?text=Cappuccino+Art",
  },
  {
    name: "Affogato Gelato",
    detail: "Es krim vanilla disiram espresso panas, manis dan pahit menyatu.",
    harga: "Rp30.000",
    pic: "https://placehold.co/400x250?text=Affogato+Gelato",
  },
  {
    name: "Lemon Tea Sparkling",
    detail: "Teh lemon segar dengan soda, cocok untuk cuaca panas.",
    harga: "Rp20.000",
    pic: "https://placehold.co/400x250?text=Lemon+Tea+Sparkling",
  },
  {
    name: "French Toast Berry",
    detail: "Roti panggang lembut disajikan dengan buah berry dan madu.",
    harga: "Rp24.000",
    pic: "https://placehold.co/400x250?text=French+Toast+Berry",
  },
  {
    name: "Mie Goreng Cafe",
    detail: "Mie goreng spesial dengan topping telur dan sosis.",
    harga: "Rp22.000",
    pic: "https://placehold.co/400x250?text=Mie+Goreng+Cafe",
  },
  {
    name: "Hot Chocolate Cream",
    detail: "Coklat panas dengan whipped cream dan taburan choco chips.",
    harga: "Rp27.000",
    pic: "https://placehold.co/400x250?text=Hot+Chocolate+Cream",
  },
  {
    name: "Smoothie Mangga",
    detail: "Minuman buah mangga segar, lembut dan menyehatkan.",
    harga: "Rp23.000",
    pic: "https://placehold.co/400x250?text=Smoothie+Mangga",
  },
  {
    name: "Sandwich Ayam Mayo",
    detail: "Sandwich isi ayam cincang dan mayones, cocok buat brunch.",
    harga: "Rp21.000",
    pic: "https://placehold.co/400x250?text=Sandwich+Ayam+Mayo",
  },
  {
    name: "Donat Gula Halus",
    detail: "Donat klasik tabur gula halus, lembut dan manis.",
    harga: "Rp10.000",
    pic: "https://placehold.co/400x250?text=Donat+Gula+Halus",
  },
];

export default function MenuPage() {
  return (
    <section className="py-10 px-4 md:px-10 bg-[#D6C0B3] min-h-screen">
      <h2 className="text-2xl font-semibold text-center mb-6 text-brown-900">
        Daftar Menu
      </h2>

      <div className="grid gap-6 md:flex md:flex-wrap md:justify-center md:gap-4">
        {semuaMenu.map((item, index) => (
          <Card
            key={index}
            className="shadow-sm overflow-hidden w-full md:w-[30%] lg:w-[22%]"
          >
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
        <Link href="/">
          <Button className="mt-6 bg-white text-black rounded-full px-6 py-3 text-base shadow-md hover:bg-gray-200 transition">
            Kembali ke Beranda
          </Button>
        </Link>
      </div>
    </section>
  );
}
