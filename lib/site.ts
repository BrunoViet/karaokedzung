// Nguồn dữ liệu duy nhất cho toàn site: nội dung hiển thị, metadata và JSON-LD đều đọc từ đây
// để thông tin NAP (Name - Address - Phone) luôn nhất quán — yếu tố quan trọng của SEO địa phương.

export const SITE_URL = 'https://www.karaokedzung.online'

export const business = {
  name: 'Karaoke Dzũng',
  alternateNames: ['Karaoke Dzung', 'Karaoke Dzũng Huế', 'Quán Karaoke Dzũng'],
  phones: [
    { display: '0906 404 048', tel: '+84906404048' },
    { display: '0903 532 106', tel: '+84903532106' },
  ],
  zalo: 'https://zalo.me/0906404048',
  email: 'dzungdzung3000@yahoo.com.vn',
  facebook: 'https://www.facebook.com/profile.php?id=100063699004441',
  address: {
    street: '2/29 Lê Hồng Phong',
    // Theo địa giới hành chính mới (2025) — khớp với địa chỉ trên Google Maps.
    ward: 'Thuận Hóa',
    oldWard: 'Phú Nhuận',
    city: 'Huế',
    region: 'Thành phố Huế',
    postalCode: '530000',
    full: '2/29 Lê Hồng Phong, Thuận Hóa, TP. Huế',
  },
  geo: { lat: 16.460363, lng: 107.591755 },
  mapsUrl: 'https://www.google.com/maps?cid=808036098098800756',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=16.460363,107.591755',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826.2995394717!2d107.59175567601365!3d16.460363584277214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3141a13f1c8c909b%3A0xb3d0c0fce979874!2sKaraoke%20Dzung!5e0!3m2!1svi!2s!4v1709561520773!5m2!1svi!2s',
  // Giờ mở cửa: 9:00 – 24:00 mỗi ngày (giờ Việt Nam)
  hours: { open: 9, close: 24, label: '9:00 – 24:00', days: 'Mở cửa tất cả các ngày trong tuần' },
}

export type Room = {
  slug: string
  name: string
  tag: string
  image: string
  summary: string
  bestFor: string
}

export const rooms: Room[] = [
  {
    slug: 'vip',
    name: 'Phòng VIP',
    tag: 'Rộng nhất',
    image: '/images/room1.jpg',
    summary:
      'Không gian rộng, trần đèn LED nhiều lớp, sân khấu nhỏ và dàn loa lớn. Hợp cho tiệc công ty, liên hoan đông người.',
    bestFor: 'Nhóm đông, tiệc công ty',
  },
  {
    slug: 'cao-cap',
    name: 'Phòng Cao Cấp',
    tag: 'Phục vụ trọn gói',
    image: '/images/room4.jpg',
    summary: 'Trang trí hiện đại, phục vụ đồ ăn uống tận phòng từ A đến Z.',
    bestFor: 'Sinh nhật, họp mặt',
  },
  {
    slug: 'gia-dinh',
    name: 'Phòng Gia Đình',
    tag: 'Ấm cúng',
    image: '/images/room3.jpg',
    summary: 'Không gian nhẹ nhàng, tình cảm để cả nhà cùng hát, cùng ăn uống và trò chuyện.',
    bestFor: 'Gia đình, người thân',
  },
  {
    slug: 'thuong',
    name: 'Phòng Thường',
    tag: 'Giá bình dân',
    image: '/images/room2.jpg',
    summary: 'Âm thanh sống động, thiết bị hiện đại với giá bình dân. Phù hợp cho sinh viên và nhóm bạn.',
    bestFor: 'Sinh viên, nhóm bạn',
  },
]

export const menu = [
  { name: 'Trái cây', note: 'Đĩa trái cây tươi theo mùa, cắt sẵn' },
  { name: 'Mực nướng', note: 'Món được gọi nhiều nhất, đậm vị biển miền Trung' },
  { name: 'Bia', note: 'Bia lon, bia chai các loại, ướp lạnh sẵn' },
  { name: 'Nước ngọt', note: 'Coca, Pepsi, Sprite, 7UP' },
]

export const faqs = [
  {
    q: 'Karaoke Dzũng ở đâu tại Huế?',
    a: 'Quán ở 2/29 Lê Hồng Phong, phường Thuận Hóa (phường Phú Nhuận cũ), TP. Huế, nằm trong hẻm 2/29 đường Lê Hồng Phong, gần trung tâm thành phố. Tìm "Karaoke Dzung" trên Google Maps để được chỉ đường.',
  },
  {
    q: 'Quán mở cửa lúc mấy giờ?',
    a: 'Karaoke Dzũng mở cửa từ 9:00 sáng đến 24:00 tất cả các ngày trong tuần, kể cả cuối tuần và ngày lễ.',
  },
  {
    q: 'Làm sao để đặt phòng karaoke?',
    a: 'Gọi hotline 0906 404 048 hoặc 0903 532 106, hoặc nhắn Zalo 0906 404 048. Cho quán biết số người, giờ đến và loại phòng muốn đặt; quán sẽ giữ phòng cho bạn.',
  },
  {
    q: 'Quán có những loại phòng nào?',
    a: 'Có 4 loại phòng: Phòng VIP cho nhóm đông, Phòng Cao Cấp phục vụ trọn gói, Phòng Gia Đình ấm cúng và Phòng Thường giá bình dân cho sinh viên, nhóm bạn.',
  },
  {
    q: 'Giá hát karaoke ở Karaoke Dzũng bao nhiêu?',
    a: 'Giá tính theo giờ và tùy loại phòng, ở mức bình dân so với các quán karaoke ở Huế. Gọi 0906 404 048 để được báo giá chính xác theo khung giờ bạn muốn đến.',
  },
  {
    q: 'Có tổ chức sinh nhật, liên hoan được không?',
    a: 'Được. Phòng VIP và Phòng Cao Cấp phù hợp cho sinh nhật, liên hoan lớp, tiệc công ty. Báo trước khi đặt phòng để quán chuẩn bị trái cây, đồ uống và đồ nhắm.',
  },
  {
    q: 'Quán có phục vụ đồ ăn, đồ uống không?',
    a: 'Có. Quán phục vụ trái cây tươi, mực nướng, bia và nước ngọt các loại ngay tại phòng.',
  },
]
