// 実店舗の情報が確認できたら、下の仮価格・営業時間・URLを差し替えます。
export const siteContent = {
  brand: 'MAGOKOROカフェ｜制作見本',
  hero: {
    title: ['忙しい毎日に、', 'コーヒーでひと息。'],
    description: '静かな店内で、ほっとする時間を。',
  },
  offer: { name: 'コーヒー', price: 550, taxLabel: '税込・見本' },
  menu: { title: 'メニュー', label: 'メニューを見る' },
  menuExtras: [
    { name: 'カフェラテ', price: 660, image: { src: 'cafe-latte.jpg', alt: '葉っぱのラテアートを描いたカフェラテ' } },
    { name: 'ベイクドチーズケーキ', price: 700, image: { src: 'cafe-cheesecake.jpg', alt: 'お皿に盛り付けたベイクドチーズケーキ一切れ' } },
  ],
  booking: {
    label: '席を予約する',
    url: '',
    note: '予約先は見本です',
    notice: '実際の予約受付や情報の送信は行いません。',
  },
  interior: { title: '店内のご案内', caption: ['窓辺で、', 'ひと息。'] },
  location: {
    title: 'アクセス',
    accessLabel: '営業時間・アクセスを見る',
    hours: '営業時間 7:00〜20:00',
    closedDays: '定休日は土曜日',
    address: '',
    area: '大阪市福島区周辺',
    mapLabel: '見本地図',
    mapNote: '店舗位置を示すものではありません。',
    mapEmbedUrl: '',
  },
  socials: [
    { label: '公式LINE', url: '', notice: 'お問い合わせ用の公式LINEは未設定です。' },
    { label: 'Instagram', url: '', notice: '店内の雰囲気や営業情報を紹介するInstagramは未設定です。' },
  ],
  closing: { title: ['今日も、', 'コーヒーでひと息。'] },
  // 実写真は public/images/ に置き、用途ごとの src と alt を更新します。
  images: {
    hero: { src: 'cafe-hero.jpg', alt: '光が差し込む窓辺の席とコーヒー' },
    interior: { src: 'cafe-interior.jpg', alt: '木のテーブルに置かれたコーヒー' },
    menu: { src: 'cafe-coffee.jpg', alt: 'カップに入ったコーヒー' },
    closing: { src: 'cafe-closing.jpg', alt: '木の椅子とテーブルが並ぶ明るい店内' },
    map: { src: 'cafe-map.jpg' },
  },
};
