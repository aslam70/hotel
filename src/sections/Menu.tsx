import { useEffect, useRef, useState } from 'react';

interface MenuItem {
  name: string;
  code: number;
  price: number;
  image: string;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    title: 'Breakfast',
    items: [
      { name: 'Parata/Ruti', code: 1, price: 30, image: '/images/food-paratha.png' },
      { name: 'Luchi', code: 2, price: 50, image: '/images/food-paratha.png' },
      { name: 'Mixed Vegetable', code: 5, price: 50, image: '/images/food-vegetable.png' },
      { name: 'Chana Dal', code: 6, price: 50, image: '/images/food-vegetable.png' },
      { name: 'Milk Tea', code: 166, price: 30, image: '/images/food-milktea.png' },
      { name: 'Coffee', code: 158, price: 100, image: '/images/food-milktea.png' },
      { name: 'Tanduri', code: 272, price: 30, image: '/images/food-paratha.png' },
      { name: 'Nan Ruti', code: 3, price: 50, image: '/images/food-paratha.png' },
      { name: 'Dal Koliza', code: 25, price: 70, image: '/images/food-vegetable.png' },
      { name: 'Egg (Any Style)', code: 252, price: 30, image: '/images/food-crispy-chicken.png' },
      { name: 'Raw Tea', code: 270, price: 20, image: '/images/food-milktea.png' },
      { name: 'Coffee 1/2', code: 248, price: 70, image: '/images/food-milktea.png' },
    ],
  },
  {
    title: 'Soup & Chowmein',
    items: [
      { name: 'Cream of Chicken Soup', code: 91, price: 150, image: '/images/food-soup.png' },
      { name: 'Mixed Chowmein', code: 100, price: 500, image: '/images/food-sweet-sour.png' },
      { name: 'American Chopsey', code: 101, price: 500, image: '/images/food-sweet-sour.png' },
      { name: 'Chowmein (Chicken/Beef)', code: 99, price: 480, image: '/images/food-sweet-sour.png' },
    ],
  },
  {
    title: 'Vegetables & Salad',
    items: [
      { name: 'Vegetable with Oyster sauce', code: 102, price: 100, image: '/images/food-vegetable.png' },
      { name: 'Mixed Vegetable', code: 103, price: 100, image: '/images/food-vegetable.png' },
      { name: 'National Food Special Vegetable', code: 104, price: 150, image: '/images/food-vegetable.png' },
      { name: 'Green Salad with Olive Oil', code: 77, price: 220, image: '/images/food-salad.png' },
      { name: 'Chicken Cashewnut salad', code: 500, price: 500, image: '/images/food-salad.png' },
      { name: 'Chicken Salad', code: 79, price: 420, image: '/images/food-salad.png' },
      { name: 'National Food Special Salad', code: 83, price: 600, image: '/images/food-salad.png' },
    ],
  },
  {
    title: 'Chicken (1:3)',
    items: [
      { name: 'Chicken With Vegetable', code: 105, price: 400, image: '/images/food-chicken-veg.png' },
      { name: 'Chicken Chilli Onion', code: 106, price: 480, image: '/images/food-chicken-chilli.png' },
      { name: 'Sweet & Sour Chicken', code: 107, price: 480, image: '/images/food-sweet-sour.png' },
      { name: 'Chicken With Red Curry (Thai)', code: 108, price: 500, image: '/images/food-chicken-veg.png' },
      { name: 'Chicken With Green Curry (Thai)', code: 109, price: 500, image: '/images/food-chicken-veg.png' },
      { name: 'Sizzling Chicken', code: 110, price: 550, image: '/images/food-chicken-chilli.png' },
      { name: 'Crispy Chicken', code: 112, price: 500, image: '/images/food-crispy-chicken.png' },
      { name: 'Thai Fried Chicken', code: 113, price: 500, image: '/images/food-crispy-chicken.png' },
      { name: 'Chicken Escalope', code: 114, price: 450, image: '/images/food-crispy-chicken.png' },
      { name: 'Chicken With Mushroom', code: 115, price: 500, image: '/images/food-chicken-veg.png' },
    ],
  },
  {
    title: 'Dessert/Sweets & Lassi',
    items: [
      { name: 'Sora Doi', code: 146, price: 300, image: '/images/food-doi.png' },
      { name: 'Patil Doi', code: 147, price: 600, image: '/images/food-doi.png' },
      { name: 'Cup Doi', code: 148, price: 50, image: '/images/food-doi.png' },
      { name: 'Khirsa Doi', code: 149, price: 600, image: '/images/food-doi.png' },
      { name: 'Salted Lassi', code: 197, price: 120, image: '/images/food-lassi.png' },
      { name: 'Sweet Lassi', code: 198, price: 130, image: '/images/food-lassi.png' },
    ],
  },
  {
    title: 'More Desserts',
    items: [
      { name: 'Creme Caramel', code: 132, price: 100, image: '/images/food-roshmalai.png' },
      { name: 'Pudding', code: 133, price: 100, image: '/images/food-roshmalai.png' },
      { name: 'Rosh Malai 1Kg', code: 134, price: 600, image: '/images/food-roshmalai.png' },
      { name: 'Dodhia Sandesh 1Kg', code: 136, price: 600, image: '/images/food-doi.png' },
      { name: 'Ghee Kalo Jam 1Kg', code: 137, price: 600, image: '/images/food-doi.png' },
      { name: 'Special Chomchom 1Kg', code: 141, price: 500, image: '/images/food-roshmalai.png' },
      { name: 'Special Kalojam 1Kg', code: 142, price: 400, image: '/images/food-roshmalai.png' },
      { name: 'Special Rosogolla (Sponge) 1Kg', code: 143, price: 400, image: '/images/food-roshmalai.png' },
    ],
  },
];

function MenuCard({ category }: { category: MenuCategory }) {
  return (
    <div className="bg-[#1A1A1A] rounded-lg p-4 flex flex-col">
      {/* Header */}
      <div className="text-center mb-3">
        <p className="text-white text-xs tracking-wider mb-1" style={{ fontFamily: 'Inter' }}>
          National Food Village
        </p>
        <h3 className="menu-category-title">{category.title}</h3>
      </div>

      {/* Items */}
      <div className="flex-1 space-y-2.5">
        {category.items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-12 rounded-full object-cover shrink-0 bg-[#2a2a2a]"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-white text-xs font-medium truncate">{item.name}</span>
                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  <span className="text-gray-400 text-[10px]">{item.code}</span>
                  <span className="bg-[#F5A623] text-[#1A1A1A] text-[10px] font-bold rounded-full w-8 h-8 flex items-center justify-center">
                    {item.price}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <p className="text-gray-500 text-[10px] text-center mt-4 leading-tight">
        Please Accept our Apology if your Preferences are not Available.<br />
        Prices are Excluding 5% VAT and 5% Service Charge.
      </p>
    </div>
  );
}

export default function Menu() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="menu"
      ref={ref}
      className={`py-20 bg-white transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="section-heading text-center mb-12">Our Menus</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuData.map((category, index) => (
            <MenuCard key={index} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
