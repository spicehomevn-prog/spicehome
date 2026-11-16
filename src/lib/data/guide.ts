import type { BilingualText } from '@/context/LanguageContext'

export type GuideCategory = 'food' | 'cafes' | 'shopping' | 'attractions' | 'transport' | 'vegetarian' | 'beauty'

export interface GuideItem {
  id: string
  category: GuideCategory
  name: BilingualText
  description: BilingualText
  address?: string
  hours?: string
  tip?: BilingualText
  mapsUrl?: string
  photo?: string
}

export const guideItems: GuideItem[] = [
  // Food
  {
    id: 'pho-tan-hiep',
    category: 'food',
    name: { vi: 'Phở Tân Hiệp', en: 'Phở Tân Hiệp' },
    description: {
      vi: 'Quán phở bò thảo mộc truyền thống, vị đậm đà, nước dùng ninh lâu. Cách nhà chỉ vài bước chân.',
      en: 'Traditional Vietnamese herbal beef noodle soup with a rich, slow-simmered broth. Just a short walk from the homestay.',
    },
    address: '122 Lê Văn Sỹ, Phú Nhuận, HCMC',
    hours: '6:00 – 23:00',
    mapsUrl: 'https://g.co/kgs/6N6uc2o',
    photo: '/images/guide/pho-tan-hiep.jpg',
  },
  {
    id: 'hu-tieu-hoành-tam-ky',
    category: 'food',
    name: { vi: 'Hủ Tiếu Mì Hoành Tâm Ký', en: 'Hoành Tâm Ký Noodles' },
    description: {
      vi: 'Chuyên hủ tiếu và mì hoành thánh, một trong những quán ruột của người dân Phú Nhuận.',
      en: 'Specialises in rice noodles and wonton noodles. A favourite with Phú Nhuận locals.',
    },
    address: '51 Trần Hữu Trang, Phú Nhuận, HCMC',
    hours: '8:00 – 20:00',
    mapsUrl: 'https://g.co/kgs/aVHMiUa',
    photo: '/images/guide/hu-tieu-hoanh-tam-ky.jpg',
  },
  {
    id: 'bun-bo-trang',
    category: 'food',
    name: { vi: 'Bún Bò Trang', en: 'Bún Bò Trang' },
    description: {
      vi: 'Bún bò Huế cay nồng, nước dùng sánh ngọt, rất hợp để ăn sáng bắt đầu ngày mới.',
      en: 'Spicy Huế-style beef noodle soup with a rich, savoury broth. A good way to start the morning.',
    },
    address: '84/5 Trần Hữu Trang, Phú Nhuận, HCMC',
    hours: '6:00 – 12:00',
    mapsUrl: 'https://g.co/kgs/WbVjP5V',
    photo: '/images/guide/bun-bo-trang.jpg',
  },
  {
    id: 'grandmas-pork-noodles',
    category: 'food',
    name: { vi: 'Quán Hủ Tiếu Thả Dì Ba', en: 'Quán Hủ Tiếu Thả Dì Ba' },
    description: {
      vi: 'Quán hủ tiếu lạ ở chỗ đồ ăn được thả dây từ tầng trên xuống. Hủ tiếu thịt heo đậm đà, giá bình dân. Nên đến sớm vì quán hết rất nhanh!',
      en: 'A noodle shop where the food is lowered by rope from the floor above. Rich pork hủ tiếu, very affordable. Come early, because it sells out fast!',
    },
    address: '76A Trần Hữu Trang, HCMC',
    hours: '6:00 – 18:00',
    mapsUrl: 'https://g.co/kgs/gJWxHMw',
    photo: '/images/guide/hu-tieu-tha-di-ba.jpg',
  },
  {
    id: 'banh-can-ba-hai',
    category: 'food',
    name: { vi: 'Bánh Căn Bà Hai', en: 'Bánh Căn Bà Hai' },
    description: {
      vi: 'Bánh căn nướng giòn, loại bánh nhỏ làm từ bột gạo và trứng cút, ăn kèm nước chấm đặc biệt.',
      en: 'Crispy Vietnamese mini pancakes made from rice flour and quail eggs, served with a special dipping sauce.',
    },
    address: '64 Trương Quốc Dung, Phú Nhuận, HCMC',
    hours: '8:00 – 20:00',
    mapsUrl: 'https://g.co/kgs/Sk4CFia',
    photo: '/images/guide/banh-can-ba-hai.jpg',
  },
  {
    id: 'com-tam-phuong',
    category: 'food',
    name: { vi: 'Cơm Tấm Phương', en: 'Cơm Tấm Phương' },
    description: {
      vi: 'Cơm tấm sườn nướng, món đặc sản của Sài Gòn. Bữa sáng nhanh, ngon và đậm đà.',
      en: 'Broken rice with grilled pork chop, a classic Saigon dish. A quick, tasty and filling breakfast.',
    },
    address: '413 Huỳnh Văn Bánh, Phú Nhuận, HCMC',
    hours: '6:00 – 10:00',
    mapsUrl: 'https://g.co/kgs/dzxmcah',
    photo: '/images/guide/com-tam-phuong.jpg',
  },

  // Cafes
  {
    id: 'oasis-cafe',
    category: 'cafes',
    name: { vi: 'Oasis Cafe – Koi Fish Cafe', en: 'Oasis Cafe – Koi Fish Cafe' },
    description: {
      vi: 'Quán cà phê có hồ cá koi và kiến trúc kiểu làng châu Âu, không gian xanh mát, yên tĩnh giữa thành phố.',
      en: 'A café with koi ponds and European village-style architecture, green and peaceful in the middle of the city.',
    },
    address: '176/1B Lê Văn Sỹ, Phú Nhuận, HCMC',
    hours: '7:00 – 23:00',
    tip: {
      vi: 'Nên đi buổi sáng hoặc chiều tà. Cuối tuần quán đông, bạn nên đến sớm.',
      en: 'Best in the morning or late afternoon. It gets busy on weekends, so come early.',
    },
    mapsUrl: 'https://share.google/9XRIWBBb2Tii7YHPl',
    photo: '/images/guide/oasis-cafe.jpg',
  },
  {
    id: 'den-da-coffee',
    category: 'cafes',
    name: { vi: 'Đen Đá Coffee (24/24)', en: 'Đen Đá Coffee (Open 24/7)' },
    description: {
      vi: 'Quán cà phê mở cửa 24/24, có cà phê đen đá, trà sữa, bánh mì nướng và đồ ngọt. Hợp cho những đêm muộn hoặc sáng sớm.',
      en: 'A 24-hour café serving Vietnamese black iced coffee, milk tea, toasted bread and desserts. Good for late nights or early mornings.',
    },
    address: '110 Lê Văn Sỹ, Phú Nhuận, HCMC',
    hours: '24/7',
    mapsUrl: 'https://share.google/Qeuz9Ht0thNrQ9KtR',
    photo: '/images/guide/den-da-coffee.jpg',
  },
  {
    id: 'c-fleur-cafe',
    category: 'cafes',
    name: { vi: 'C.Fleur Cafe', en: 'C.Fleur Cafe' },
    description: {
      vi: 'Quán cà phê nhỏ xinh, ấm cúng, có hoa tươi. Quán bán cà phê, trà, bánh ngọt và có cả một tiệm thời trang nhỏ ngay bên trong.',
      en: 'A small café with fresh flowers and cosy décor. It serves coffee, tea and pastries, and has a small fashion boutique at the back.',
    },
    address: '10L Trần Hữu Trang, Phú Nhuận, HCMC',
    hours: '8:00 – 21:00',
    photo: '/images/guide/c-fleur-cafe.jpg',
  },
  {
    id: 'phuong-ca-phe',
    category: 'cafes',
    name: { vi: 'Phường Cà Phê', en: 'Phường Cà Phê' },
    description: {
      vi: 'Quán cà phê quen thuộc của người dân Phú Nhuận, không gian thoải mái, giá bình dân, mở cửa từ sáng sớm.',
      en: 'A regular spot for Phú Nhuận locals, with a relaxed atmosphere and affordable prices. Open from early morning.',
    },
    address: '115/102 Lê Văn Sỹ, Phú Nhuận, HCMC',
    hours: '7:30 – 22:00',
    photo: '/images/guide/phuong-ca-phe.jpg',
  },
  {
    id: 'nho-cafe',
    category: 'cafes',
    name: { vi: 'NHỎ Cafe', en: 'NHỎ Cafe' },
    description: {
      vi: 'Quán cà phê hoài cổ, trang trí theo kiểu thập niên 80-90. Quán nằm ven đường tàu, yên tĩnh và rất có cá tính.',
      en: 'A nostalgic café decorated in 1980s and 90s style. It sits beside the railway line, quiet and full of character.',
    },
    address: '115/30 Lê Văn Sỹ, Phú Nhuận, HCMC',
    hours: '8:00 – 22:00',
    tip: {
      vi: 'Bạn chụp ảnh bằng điện thoại thoải mái, nhưng quán không cho chụp bằng máy ảnh chuyên nghiệp.',
      en: 'Smartphone photos are welcome, but professional camera shoots are not allowed inside.',
    },
    photo: '/images/guide/nho-cafe.jpg',
  },
  {
    id: 'mien-dong-thao',
    category: 'cafes',
    name: { vi: 'Cà Phê Miền Đồng Thảo', en: 'Miền Đồng Thảo Café' },
    description: {
      vi: 'Quán cà phê sân vườn rộng, xanh mát như đồng cỏ, hợp cho nhóm bạn hoặc buổi họp mặt gia đình.',
      en: 'A large garden café that feels like a meadow. Good for groups, family outings or a long lazy afternoon.',
    },
    address: '221A Nguyễn Trọng Tuyển, Phú Nhuận, HCMC',
    hours: '7:00 – 23:00',
    photo: '/images/guide/mien-dong-thao.jpg',
  },

  // Shopping
  {
    id: 'bach-hoa-xanh',
    category: 'shopping',
    name: { vi: 'Bách Hóa Xanh', en: 'Bách Hóa Xanh Supermarket' },
    description: {
      vi: 'Siêu thị tiện lợi chúng tôi hay giới thiệu nhất cho khách nước ngoài. Có thực phẩm tươi, đồ thiết yếu, giá niêm yết rõ ràng.',
      en: 'The grocery store we recommend most to foreign guests. Fresh food, daily essentials and clearly labelled prices.',
    },
    address: '123 Trần Hữu Trang, Phú Nhuận',
    hours: '6:00 – 21:00',
    tip: {
      vi: 'Giá niêm yết rõ ràng, không cần mặc cả. Chấp nhận thẻ và tiền mặt.',
      en: 'Fixed prices, no bargaining needed. Accepts cards and cash.',
    },
    photo: '/images/guide/bach-hoa-xanh.jpg',
  },
  {
    id: 'winmart',
    category: 'shopping',
    name: { vi: 'WinMart Convenient Store', en: 'WinMart Convenient Store' },
    description: {
      vi: 'Cửa hàng tiện lợi gần nhà với đầy đủ đồ dùng hằng ngày.',
      en: 'Nearby convenience store with all daily necessities.',
    },
    address: '137 Trần Hữu Trang, Phú Nhuận',
    hours: '8:00 – 21:00',
    photo: '/images/guide/winmart.jpg',
  },
  {
    id: 'circle-k',
    category: 'shopping',
    name: { vi: 'Circle K (24/7)', en: 'Circle K (Open 24/7)' },
    description: {
      vi: 'Cửa hàng tiện lợi mở cửa 24/7, tiện cho những lúc cần mua đồ khuya.',
      en: 'Convenience store open around the clock, handy for late-night essentials.',
    },
    address: '135 Lê Văn Sỹ, Phú Nhuận',
    hours: '24/7',
    photo: '/images/guide/circle-k.jpg',
  },
  {
    id: 'cho-tran-huu-trang',
    category: 'shopping',
    name: { vi: 'Chợ Trần Hữu Trang', en: 'Trần Hữu Trang Local Market' },
    description: {
      vi: 'Chợ truyền thống của khu phố, bán rau củ tươi và đặc sản vùng. Ghé chợ là một trải nghiệm văn hóa thú vị.',
      en: 'Traditional local market with fresh produce and regional specialties. A lively look at local culture.',
    },
    address: '84C Trần Hữu Trang, Phú Nhuận',
    hours: '6:00 – 17:00',
    tip: {
      vi: 'Nên đi cùng người Việt hoặc người nói được tiếng Việt để tránh bị tính giá cao.',
      en: 'Best visited with a Vietnamese speaker to avoid tourist pricing.',
    },
    photo: '/images/guide/cho-tran-huu-trang.webp',
  },

  // Attractions
  {
    id: 'nguyen-hue',
    category: 'attractions',
    name: { vi: 'Phố đi bộ Nguyễn Huệ', en: 'Nguyễn Huệ Walking Street' },
    description: {
      vi: 'Phố đi bộ biểu tượng của Sài Gòn. Từ đây bạn nhìn thấy Nhà hát Thành phố và có thể đặt xe buýt 2 tầng đi tham quan.',
      en: "One of Saigon's signature landmarks. From here you can see the Opera House and board the double-decker sightseeing bus.",
    },
    tip: {
      vi: 'Rực rỡ nhất vào buổi tối cuối tuần, có nhiều tiết mục biểu diễn ngoài trời.',
      en: 'Liveliest on weekend evenings, with open-air performances and street entertainment.',
    },
    photo: '/images/guide/nguyen-hue.jpg',
  },
  {
    id: 'bach-dang-wharf',
    category: 'attractions',
    name: { vi: 'Công viên Bến Bạch Đằng', en: 'Bach Dang Wharf Park' },
    description: {
      vi: 'Nằm cuối đường Nguyễn Huệ. Bạn có thể ngắm sông Sài Gòn và thư giãn ở các quán cà phê ven sông.',
      en: 'At the end of Nguyễn Huệ Street. Enjoy Saigon River views and relax at the riverside cafés.',
    },
    photo: '/images/guide/bach-dang.webp',
  },
  {
    id: 'bui-vien',
    category: 'attractions',
    name: { vi: 'Phố đi bộ Bùi Viện', en: 'Bùi Viện Walking Street' },
    description: {
      vi: 'Khu vui chơi về đêm của Sài Gòn, với quán bar, pub, nhạc sống và đồ ăn đường phố sôi động.',
      en: "Saigon's nightlife hub, with bars, pubs, live music and street food.",
    },
    tip: {
      vi: 'Nên đến sau 8 giờ tối để cảm nhận trọn không khí ở đây.',
      en: 'Best visited after 8 PM for the full atmosphere.',
    },
    photo: '/images/guide/bui-vien.jpg',
  },
  {
    id: 'independence-palace',
    category: 'attractions',
    name: { vi: 'Dinh Độc Lập', en: 'Independence Palace' },
    description: {
      vi: 'Di tích lịch sử quan trọng, nay là bảo tàng mở cửa cho công chúng tham quan. Kiến trúc mang nét riêng của thập niên 60.',
      en: 'A major historical landmark, now open as a public museum, with distinctive 1960s architecture.',
    },
    photo: '/images/guide/independence-palace.jpg',
  },
  {
    id: 'city-post-office',
    category: 'attractions',
    name: { vi: 'Bưu điện Thành phố', en: 'Saigon Central Post Office' },
    description: {
      vi: 'Công trình kiến trúc thời Pháp thuộc đặc sắc, nằm ngay cạnh Nhà thờ Đức Bà. Đây là điểm chụp hình nổi tiếng.',
      en: 'French colonial architecture next to Notre Dame Cathedral, and a popular photo spot.',
    },
    photo: '/images/guide/post-office.jpg',
  },
  {
    id: 'cu-chi-tunnels',
    category: 'attractions',
    name: { vi: 'Địa đạo Củ Chi', en: 'Củ Chi Tunnels' },
    description: {
      vi: 'Hệ thống địa đạo huyền thoại từ thời kháng chiến, cách trung tâm khoảng 1,5 giờ đi xe. Một trải nghiệm lịch sử độc đáo.',
      en: 'A legendary underground tunnel network from wartime, about 1.5 hours from the city centre. A unique historical experience.',
    },
    tip: {
      vi: 'Nên đặt tour trên KLook để tránh bị lừa. Có thể kết hợp với tour Đồng bằng sông Cửu Long.',
      en: 'Book through KLook to avoid scams. Can be combined with a Mekong Delta tour for a full day trip.',
    },
    photo: '/images/guide/cu-chi.jpg',
  },

  // Transport
  {
    id: 'grab',
    category: 'transport',
    name: { vi: 'Ứng dụng Grab', en: 'Grab App' },
    description: {
      vi: 'Ứng dụng đặt xe phổ biến nhất Việt Nam, giá rẻ, tiện lợi, còn đặt được đồ ăn giao tới phòng.',
      en: 'The most popular ride-hailing app in Vietnam. It is affordable and reliable, and also delivers food to your room.',
    },
    tip: {
      vi: 'Bạn nên tải Grab trước khi đến. Thanh toán được bằng thẻ hoặc tiền mặt.',
      en: 'Download Grab before you arrive. You can pay by card or cash.',
    },
  },
  {
    id: 'public-bus',
    category: 'transport',
    name: { vi: 'Xe buýt công cộng', en: 'Public Bus' },
    description: {
      vi: 'Nhiều tuyến buýt gần nhà đến trung tâm và sân bay. Bạn mở Google Maps, chọn chế độ phương tiện công cộng để xem tuyến.',
      en: 'Multiple bus routes nearby to the city centre and airport. Use Google Maps in public transport mode for routes.',
    },
    tip: {
      vi: 'Nhà ga xe lửa cách homestay chỉ khoảng 5 phút đi bộ.',
      en: 'The railway station is about 5 minutes on foot from the homestay.',
    },
  },
  {
    id: 'vexere',
    category: 'transport',
    name: { vi: 'Xe khách liên tỉnh (Vexere)', en: 'Intercity Bus (Vexere)' },
    description: {
      vi: 'Đặt vé xe khách và xe giường nằm đi các tỉnh qua Vexere.com, tiện lợi và giá tốt.',
      en: 'Book intercity buses and sleeper buses through Vexere.com, which is convenient and affordable.',
    },
  },

  // Vegetarian
  {
    id: 'quan-chay-120',
    category: 'vegetarian',
    name: { vi: 'Quán Chay 120', en: 'Quán Chay 120' },
    description: {
      vi: 'Quán cơm chay bình dân ngay gần homestay, thực đơn đa dạng, giá phải chăng, hợp cho bữa trưa hoặc ăn nhẹ.',
      en: 'Affordable vegetarian rice restaurant just a short walk away, with a varied menu and reasonable prices. Good for lunch or a light meal.',
    },
    address: '120 Trương Quốc Dung, Phú Nhuận, HCMC',
    mapsUrl: 'https://maps.app.goo.gl/mfAinvTnbwE4dutB8',
    photo: '/images/guide/quan-chay-120.jpg',
  },
  {
    id: 'hoa-uu-dam',
    category: 'vegetarian',
    name: { vi: 'Quán Chay Hoa Ưu Đàm', en: 'Hoa Uu Dam Vegetarian' },
    description: {
      vi: 'Quán chay truyền thống, nấu từ nấm và rau củ tươi. Buổi sáng có cơm tấm chay, ngoài ra có các món miền Nam thanh đạm.',
      en: 'Traditional vegetarian eatery with mushroom and fresh vegetable dishes. It serves cơm tấm for breakfast and Southern-style mains.',
    },
    address: '127/36 Cô Giang, Phú Nhuận, HCMC',
    hours: '7:00 – 13:00  &  17:00 – 20:00',
    tip: {
      vi: 'Quán đóng cửa vào mùng 2 và 16 âm lịch, bạn nên xem lịch trước khi đến.',
      en: 'Closed on the 2nd and 16th of the lunar calendar, so check the date before visiting.',
    },
    mapsUrl: 'https://maps.app.goo.gl/16p66tAHAyZz9FyK9',
    photo: '/images/guide/hoa-uu-dam.jpg',
  },
  {
    id: 'sanite',
    category: 'vegetarian',
    name: { vi: 'Sanité Restaurant', en: 'Sanité Restaurant' },
    description: {
      vi: 'Nhà hàng chay phong cách hiện đại, thực đơn sáng tạo từ nguyên liệu tự nhiên. Hợp cả với người ăn chay lẫn người muốn thử món chay.',
      en: 'Contemporary vegetarian restaurant with a creative menu made from natural ingredients. Welcoming for vegetarians and curious meat-eaters alike.',
    },
    address: '46 Trương Quốc Dung, Phú Nhuận, HCMC',
    hours: '8:00 – 22:00',
    mapsUrl: 'https://maps.app.goo.gl/sHfuu3zZZ6wYnwzp6',
    photo: '/images/guide/sanite.webp',
  },
  {
    id: 'bep-chay-de-thinh',
    category: 'vegetarian',
    name: { vi: 'Bếp Chay Đế Thính', en: 'Bếp Chay Đế Thính' },
    description: {
      vi: 'Quán cơm chay ấm cúng, phục vụ bữa trưa và chiều tối, món miền Nam thanh đạm, giá bình dân.',
      en: 'Cosy vegetarian rice spot serving lunch and dinner. Light Southern-style dishes at budget-friendly prices.',
    },
    address: '305/7/7 Lê Văn Sỹ, Tân Bình, HCMC',
    hours: 'T2–T7: 10:00–13:30  &  17:00–20:00',
    tip: {
      vi: 'Nghỉ Chủ nhật, mở cửa từ Thứ 2 đến Thứ 7.',
      en: 'Closed Sundays. Open Monday to Saturday.',
    },
    mapsUrl: 'https://maps.app.goo.gl/vid5v6V478wtWQQK6',
    photo: '/images/guide/bep-chay-de-thinh.jpg',
  },
  {
    id: 'tami-chay',
    category: 'vegetarian',
    name: { vi: 'Tami Coffee & Chay', en: 'Tami Coffee & Chay' },
    description: {
      vi: 'Nhà hàng chay hiện đại kết hợp quán cà phê, phục vụ từ bữa sáng đến tối, có đồ uống và nước ép tươi.',
      en: 'Modern vegetarian restaurant and café, open from breakfast through dinner, with drinks and fresh-pressed juices.',
    },
    address: '33 Hoàng Diệu, Phú Nhuận, HCMC',
    hours: '7:00 – 22:00',
    mapsUrl: 'https://maps.app.goo.gl/StZosQqtJWjKPWVJ6',
    photo: '/images/guide/tami-chay.jpg',
  },

  // Beauty & Spa
  {
    id: 'jun-for-hair',
    category: 'beauty',
    name: { vi: 'JUN for Hair', en: 'JUN for Hair' },
    description: {
      vi: 'Tiệm tóc có không gian xanh mát, cửa kính và ánh sáng tự nhiên. Nhận cắt, nhuộm và tạo kiểu.',
      en: 'A hair salon with lots of plants, a glass front and natural light. It offers cuts, colouring and styling.',
    },
    address: '77B Huỳnh Tịnh Của, Phú Nhuận, HCMC',
    hours: 'T3–CN: 9:30 – 20:00',
    tip: {
      vi: 'Nghỉ thứ Hai hàng tuần.',
      en: 'Closed every Monday.',
    },
    mapsUrl: 'https://share.google/gLSlDl5SUa6QB8UmR',
    photo: '/images/guide/jun-for-hair.jpg',
  },
  {
    id: '893-hair-style',
    category: 'beauty',
    name: { vi: '893 Hair Style', en: '893 Hair Style' },
    description: {
      vi: 'Tiệm làm tóc trong hẻm Lê Văn Sỹ, nhận cắt, nhuộm, tạo kiểu theo lịch hẹn.',
      en: 'A hair salon in an alley off Lê Văn Sỹ. Cuts, colour and styling by appointment.',
    },
    address: '182/5 Lê Văn Sỹ, Phú Nhuận, HCMC',
    mapsUrl: 'https://share.google/TqV4rEiCp5VfJsdZy',
    photo: '/images/guide/893-hair-style.jpg',
  },
  {
    id: 'mia-goi-dau',
    category: 'beauty',
    name: { vi: 'MIA Gội Đầu Dưỡng Sinh', en: 'MIA Head Spa' },
    description: {
      vi: 'Gội đầu dưỡng sinh kết hợp massage, giúp bạn thư giãn sau một ngày dài khám phá thành phố.',
      en: 'Therapeutic hair-washing with a relaxing scalp and shoulder massage. A good way to wind down after a day exploring the city.',
    },
    address: '417 Huỳnh Văn Bánh, Phú Nhuận, HCMC',
    hours: '7:00 – 21:00',
    mapsUrl: 'https://maps.app.goo.gl/6KBjTiJxJBQ3AL2ZA',
    photo: '/images/guide/mia-goi-dau.jpg',
  },
  {
    id: 'nha-xun',
    category: 'beauty',
    name: { vi: 'Tiệm Gội Nhà Xưn', en: 'Nhà Xưn Hair Wash' },
    description: {
      vi: 'Tiệm gội đầu nhỏ, ấm cúng trong hẻm, giá bình dân, chăm sóc chu đáo kiểu gia đình.',
      en: 'A cosy little hair-wash spot in an alley, with affordable prices and attentive, homely service.',
    },
    address: '137/18/16 Lê Văn Sỹ, Phú Nhuận, HCMC',
    mapsUrl: 'https://maps.app.goo.gl/Sxg9xMty8otfLPps8',
  },
  {
    id: 'tyni-nail',
    category: 'beauty',
    name: { vi: 'Tyni Nail – Gội Đầu', en: 'Tyni Nail & Head Spa' },
    description: {
      vi: 'Tiệm làm móng và gội đầu dưỡng sinh. Làm móng, dưỡng tóc và thư giãn ở cùng một chỗ.',
      en: 'Nail and therapeutic hair-wash studio. Manicures, scalp care and relaxation in one place.',
    },
    address: '180B Lê Văn Sỹ, Phú Nhuận, HCMC',
    mapsUrl: 'https://maps.app.goo.gl/7NGd9jeCpqVuZR1b6',
    photo: '/images/guide/tyni-nail.jpg',
  },
  {
    id: 'mam-spa',
    category: 'beauty',
    name: { vi: 'Mầm Spa', en: 'Mầm Spa' },
    description: {
      vi: 'Spa trị liệu có massage toàn thân, chăm sóc da và gội đầu thảo mộc. Không gian yên tĩnh.',
      en: 'A therapeutic spa offering full-body massage, skincare and herbal hair treatment in a quiet space.',
    },
    address: '184/4B Lê Văn Sỹ, Phú Nhuận, HCMC',
    hours: '10:00 – 21:00',
    tip: {
      vi: 'Dịch vụ tốt, giá cao hơn mặt bằng chung, nhưng đáng tiền cho một buổi thư giãn đặc biệt.',
      en: 'High-quality service at above-average prices. Worth it for a special treat.',
    },
    mapsUrl: 'https://maps.app.goo.gl/aEuWF6QCfqVX3DYU7',
    photo: '/images/guide/mam-spa.jpg',
  },
]

export const guideByCategory = {
  food: guideItems.filter(i => i.category === 'food'),
  cafes: guideItems.filter(i => i.category === 'cafes'),
  shopping: guideItems.filter(i => i.category === 'shopping'),
  attractions: guideItems.filter(i => i.category === 'attractions'),
  transport: guideItems.filter(i => i.category === 'transport'),
  vegetarian: guideItems.filter(i => i.category === 'vegetarian'),
  beauty: guideItems.filter(i => i.category === 'beauty'),
}
