import { z } from "zod";

export const productSchema = z
  .object({
    title: z
      .string()
      .min(3, "اسم المنتج يجب أن يكون 3 أحرف على الأقل")
      .nonempty("اسم المنتج مطلوب"),
    category: z.string().nonempty("يرجى اختيار التصنيف الرئيسي"),
    price: z.coerce.number().positive("السعر يجب أن يكون أكبر من 0"),
    priceAfterDiscount: z.coerce.number().min(0, "السعر بعد الخصم غير صحيح"),
    quantity: z.coerce.number().int().min(0, "الكمية يجب أن تكون 0 أو أكثر"),
    desc: z.string().min(20, "وصف المنتج يجب أن يكون 20 حرفاً على الأقل"),
    images: z
      .array(z.any())
      .min(1, "يرجى رفع صورة واحدة على الأقل لغلاف المنتج")
      .max(6, "أقصى عدد للصور هو 6 صور"),
  })
  .refine(
    (data) => {
      if (data.priceAfterDiscount && data.priceAfterDiscount > 0) {
        return data.priceAfterDiscount < data.price;
      }
      return true;
    },
    {
      message: "السعر بعد الخصم يجب أن يكون أقل من السعر الأصلي",
      path: ["priceAfterDiscount"],
    }
  );