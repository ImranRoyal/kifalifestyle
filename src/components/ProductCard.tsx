import WhatsAppButton from "./WhatsAppButton";

interface ProductCardProps {
  name: string;
  image: string;
  description: string;
  moq: string;
}

export default function ProductCard({ name, image, description, moq }: ProductCardProps) {
  const message = `Hello Kifa Lifestyle, I am interested in ${name} (MOQ: ${moq}). Please share more details.`;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 flex flex-col h-full">
      
      {/* Image section */}
      <div className="w-full aspect-square flex items-center justify-center overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Product info */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between text-center">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
          <p className="text-sm text-gray-500">{description}</p>
          <p className="text-sm text-gray-700 font-medium">MOQ: {moq}</p>
        </div>

        {/* WhatsApp Enquiry Button */}
        <div className="mt-4 flex justify-center">
          <WhatsAppButton message={message} label="Enquiry" />
        </div>
      </div>
    </div>
  );
}
