import { useState } from "react";

const EMPTY_IMAGES = [];

const ProductGallery = ({ images = EMPTY_IMAGES, title }) => {
  const [selection, setSelection] = useState({
    images,
    image: images[0],
  });

  const selectedImage =
    selection.images === images ? selection.image : images[0];

    if (!images.length) {
    return (
      <div className="flex-1 bg-slate-50 border border-slate-100 rounded-xl min-h-[350px] flex items-center justify-center text-slate-400">
        لا توجد صورة
      </div>
    );
  }
  
  return (
    <div className="flex flex-col-reverse sm:flex-row gap-4">
      {/* القائمة الجانبية للصور المصغرة */}
      <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-y-auto max-h-[450px] p-1 scrollbar-thin">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelection({ images, image: img })}
            className={`w-16 h-16 rounded-lg border-2 p-1 transition-all shrink-0 bg-white overflow-hidden ${
              selectedImage === img
                ? "border-slate-900 shadow-xs"
                : "border-slate-200 hover:border-slate-400"
            }`}
          >
            <img
              src={img}
              alt={`${title} ${idx}`}
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {/* صورة الغلاف الرئيسية */}
      <div className="flex-1 bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center justify-center min-h-[350px] sm:min-h-[450px]">
        <img
          src={selectedImage}
          alt={title}
          className="max-h-[400px] w-full object-contain hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default ProductGallery;
