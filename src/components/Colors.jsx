import { useState } from "react";

function Colors() {
  const colors = [
    {
      id: "grey",
      name: "Titânio",
      image: "/img/iphoneblue.png",
      colorClass: "bg-blue-500",
    },
    {
      id: "orange",
      name: "Laranja",
      image: "/img/iphoneorange.png",
      colorClass: "bg-orange-500",
    },
    {
      id: "white",
      name: "Branco",
      image: "/img/iphonesilver.png",
      colorClass: "bg-gray-300",
    },
  ];

  const models = [
    {
      name: "Pro Max ",
      screen: "6.9 polegadas",
      storage: "256GB, 512GB ou 1TB",
      battery: "33h de video",
      weight: "221g",
    },
    {
      name: "Pro",
      screen: "6.3 polegadas",
      storage: "129GB, 256GB, ou 512GB",
      battery: "29h de video",
      weight: "199g",
    },
  ];

  const [selectedColor, setSelectedColor] = useState("grey");

  const activeColor = colors.find((color) => color.id === selectedColor);

  return (
    <section id="colors" className="bg-black py-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Escolha sua Cor</h2>
          <p className="text-xl text-gray-400">
            Quatro acabamentos em titânio lindos
          </p>
        </div>

        {/* IMAGEM */}
        <div className="flex justify-center mb-12">
          <div className="relative w-full max-w-3xl">
            <div className="flex items-center justify-center min-h-[500px]">
              <img
                src={activeColor.image}
                alt={activeColor.name}
                className="max-w-full max-h-[600px]"
              />
            </div>

            {/* Nome da cor */}
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <div className="px-8 py-4 rounded-full backdrop-blur-md bg-black/40 inline-block">
                <h3 className="text-white font-semibold">{activeColor.name}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* BOTÕES DE COR */}
        <div className="flex justify-center items-center gap-8">
          {colors.map((color) => (
            <button
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className="transition-all duration-300 cursor-pointer"
            >
              <div
                className={`w-16 h-16 rounded-full border-4 ${
                  color.colorClass
                } ${
                  selectedColor === color.id
                    ? "border-white scale-110"
                    : "border-gray-600"
                }`}
              ></div>
            </button>
          ))}
        </div>

        <div className="grid gap-8 mt-20 grid-cols-2">
          {models.map((model, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-transparent rounded-3xl p-8 border border-b-gray-800"
            >
              <div text-4xl mb-4>
                📱
              </div>
              <h3 className=" text-2xl font-bold mb-3">{model.name}</h3>
              <p className="text-gray-400 mb-4">{model.screen}</p>
              <ul className="space-y-2 text-gray-300">
                <li>{model.storage}</li>
                <li>{model.battery}</li>
                <li>{model.weight}</li>
              </ul>
            </div>
          ))}
        </div>
        <div className="text-center mt-16">
          <button className="bg-blue-700 hover:bg-blue-800 text-white px-12 py-4 rounded-full text-lg font-medium transition-all duration-300 mb-8 hover:scale-105  shadow-md shadow-lg-blue-500/50 cursor-pointer">
            Compre agora á partir de R$ 9.950,00
          </button>
          <p>Ou até 12x de R$ 774,92 sem juros</p>
        </div>
      </div>
    </section>
  );
}

export default Colors;
