export default function Testimonials() {
  const reviews = [
    { text: "We are happy to see our quick prototype for our project.", role: "Designer" },
    { text: "They understood our requirement very quickly.", role: "Head of Product" },
    { text: "I found them professional, responsive, communicative.", role: "CEO" }
  ];

  return (
    <div class="bg-slate-950 text-white py-24 border-y border-black/5">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map(r => (
            <div class="group flex flex-col p-8 bg-white border border-black/5 rounded-3xl transition-all hover:-translate-y-2">
              <div class="flex justify-between items-start mb-6">
                <div class="flex text-yellow-400 text-sm"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
                <span class="bg-black text-white text-xs font-black px-3 py-1 rounded-full group-hover:bg-blue-600">5/5</span>
              </div>
              <p class="text-gray-800 text-lg italic mb-8 flex-grow">"{r.text}"</p>
              <div class="flex items-center gap-4 border-t border-black/5 pt-6 text-black">
                <div class="w-10 h-10 bg-black/5 rounded-full flex items-center justify-center font-black">C</div>
                <div>
                  <h4 class="font-black text-sm uppercase">Customer</h4>
                  <p class="text-blue-600 text-xs font-bold uppercase">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}