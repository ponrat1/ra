export type TierTone = 'gold' | 'violet' | 'azure' | 'slate'

export interface GachaTier {
  label: string
  rate: string
  tone: TierTone
  items: string[]
}

export interface GachaBox {
  id: string
  name: string
  tiers: GachaTier[]
}

const commonOcp = [
  'SALT (ใช้เป็นส่วนผสมในการสร้าง OCP)',
  'STR Biscuit Stick',
  'VIT Biscuit Stick',
  'AGI Biscuit Stick',
  'INT Biscuit Stick',
  'DEX Biscuit Stick',
  'LUK Biscuit Stick',
  'Almighty',
  'Brilliant Protection Scroll',
]

const plusStones = ['SAPPHIRE PLUS', 'DIAMOND PLUS', 'RUBY PLUS', 'TOPAZ PLUS']

export const hotweek = {
  schedule: 'วันอาทิตย์ 20.30 – 23.59 น.',
  costs: [
    { type: 'Cash', amount: '5 แคช / ครั้ง' },
    { type: 'Zeny', amount: '15,000 เซนี / ครั้ง' },
  ],
  notes: [
    'มีทั้งแบบ Zeny และ Cash',
    'ค่าหมุนของแต่ละตู้จะปรับตามกลไกการตลาด',
    'หมุนครบ 100 ครั้ง รับหินตราฟฟินวัตถุดิบหายาก',
    'หมุน 1 ครั้ง ได้ 1 คะแนนสะสม ใช้แลกของในร้านค้าพิเศษ: หินกันแตก, HD อีลูโอริ, อีลูโอริเทพ, ค้อนบวกชาโดว์',
    'เข้าเมนูชมร้านค้าตัวอย่าง เพื่อดูว่ามีไอเทมอะไรบ้างที่จะสุ่มได้',
  ],
  totalItems: 67,
  tiers: [
    {
      label: 'รางวัลใหญ่',
      rate: '1.49%',
      tone: 'gold' as TierTone,
      items: [
        'Snake Head',
        'Pecopeco Hairband',
        'Chicken Hat',
        'Rideword Hat',
        'Ship Captain Hat',
        "Wickebine's Black Ears",
        'Gangster Scarf',
        'Ninja Scroll',
        'Robo Eye',
        'Rainbow Scarf',
        "Gentleman's Pipe",
        'Pecopeco Wing Ears',
        'Angel Spirit',
        'Ramen Hat',
        'Pencil In Mouth',
        'Spiked Scarf',
        'Four Leaf Clover In Mouth',
        'Fan in Mouth',
        'Pirate Dagger',
        'Bravery Bag',
      ],
    },
    {
      label: 'หายากมาก',
      rate: '11.94%',
      tone: 'violet' as TierTone,
      items: [
        'Life Insurance',
        'Regeneration Potion',
        'Small Life Potion',
        'Special Potion',
        'Thai Perfume (ASPD)',
        'Thai Perfume (MATK)',
        'Token Of Ziegfried',
        '[Scroll] Magnificat Scroll',
      ],
    },
    {
      label: 'หายาก',
      rate: '19.40%',
      tone: 'azure' as TierTone,
      items: [
        'Elemental Earth',
        'Elemental Fire',
        'Elemental Water',
        'Elemental Wind',
        'Fire Pass Stamp',
        'LV10 Agi Scroll',
        'LV10 Blessing Scroll',
        'Resist Earth',
        'Resist Fire',
        'Resist Water',
        'Resist Wind',
        'Yggdrasil Berry',
        'Yggdrasil Seed',
      ],
    },
    {
      label: 'ของทั่วไป',
      rate: '38.81%',
      tone: 'slate' as TierTone,
      items: [
        'Aloe Leaflet',
        'Anodyne',
        'Authoritative Badge',
        'Blue Potion',
        "Cooked Nine Tail's Tails",
        'Crystal Blue',
        'Daily Login Coin',
        'Dead Branch',
        'Dragon Breath Cocktail',
        'Gift Box',
        'Green Live',
        'High end Cooking Kits',
        'Honey Pastry',
        "Hwergelmir's Tonic",
        'Imperial Cooking Kits',
        'Kafra Card',
        'Megaphone',
        'Sesame Pastry',
        'Steamed Scorpion',
        'Steamed Tongue',
        'Steel',
        'Stew Of Immortality',
        'Strawberry',
        'White Potion',
        'Wind of Verdure',
        'Yggdrasil Leaf',
      ],
    },
  ] as GachaTier[],
}

export const ocpBoxes: GachaBox[] = [
  {
    id: 'ocp-1',
    name: 'OCP EEG 1',
    tiers: [
      {
        label: 'SSR',
        rate: '1.49%',
        tone: 'gold',
        items: ['Enforcer Shoes', 'Evil Dragon Armor [1]', 'Catherina Von Bird 60th [1]'],
      },
      {
        label: 'SR',
        rate: '11.94%',
        tone: 'violet',
        items: [
          'Fallen Angel Wings [1]',
          'Shrine Maiden Hat [1]',
          'Gelerdria [3]',
          'Chemical Glove [1]',
          'Valkyrie Drop [1]',
        ],
      },
      { label: 'วัตถุดิบพิเศษ', rate: '19.40%', tone: 'azure', items: plusStones },
      { label: 'ระดับทั่วไป (ของใช้งาน)', rate: '38.81%', tone: 'slate', items: commonOcp },
    ],
  },
  {
    id: 'ocp-2',
    name: 'OCP EEG 2',
    tiers: [
      {
        label: 'SSR',
        rate: '1.49%',
        tone: 'gold',
        items: [
          'King Of Spirit Circlet [1]',
          'King Tiger Doll Hat [1]',
          'Gray Wing Boots',
          'Old Convoy Ring',
        ],
      },
      {
        label: 'SR',
        rate: '11.94%',
        tone: 'violet',
        items: [
          "Magician's Glove [1]",
          "Celine's Brooch [1]",
          'Eyes of Illusion',
          "Blacksmith's Gloves [1]",
          'Shoes of Rribunal',
        ],
      },
      {
        label: 'R',
        rate: '11.94%',
        tone: 'azure',
        items: [
          'Demonist Shoe',
          "Spirit King's Ring [1]",
          "Demon's Hand",
          'Emerald Ring [1]',
          "Arquien's Necklace [1]",
        ],
      },
      { label: 'วัตถุดิบพิเศษ', rate: '19.40%', tone: 'azure', items: plusStones },
      { label: 'ระดับทั่วไป (ของใช้งาน)', rate: '38.81%', tone: 'slate', items: commonOcp },
    ],
  },
  {
    id: 'ocp-3',
    name: 'OCP EEG 3',
    tiers: [
      {
        label: 'SSR',
        rate: '1.49%',
        tone: 'gold',
        items: [
          'Divine Guard Hat [1]',
          'Valkyrie Knife [4]',
          'Rebel Scarf [1]',
          'Rebel Pocket Watch',
          'Storm Muffler',
        ],
      },
      {
        label: 'SR',
        rate: '11.94%',
        tone: 'violet',
        items: [
          'Orb of Survivor',
          'Mighty Black Threaded Armor [1]',
          'Imperial Boots',
          'Feather Shield [1]',
          'Emerald Earring [1]',
        ],
      },
      {
        label: 'R',
        rate: '11.94%',
        tone: 'azure',
        items: ['Shadow Ring [1]', 'Skin of Ladon [1]', 'Shinobi Sash [1]', "Celine's Ribbon [1]"],
      },
      { label: 'วัตถุดิบพิเศษ', rate: '19.40%', tone: 'azure', items: plusStones },
      { label: 'ระดับทั่วไป (ของใช้งาน)', rate: '38.81%', tone: 'slate', items: commonOcp },
    ],
  },
  {
    id: 'ocp-4',
    name: 'OCP EEG 4',
    tiers: [
      {
        label: 'SSR',
        rate: '1.49%',
        tone: 'gold',
        items: ['Valkyrie Hammer [4]', 'Antique Gatling Gun [1]', 'Fafnir Scale'],
      },
      {
        label: 'SR',
        rate: '11.94%',
        tone: 'violet',
        items: [
          'Glittering Cat Choker [1]',
          'PikaPika NyanNyan Crown',
          "Giant's Protection [1]",
          'Mighty White Threaded Armor [1]',
        ],
      },
      {
        label: 'R',
        rate: '11.94%',
        tone: 'azure',
        items: [
          "Sigrun's Wings [1]",
          'High Priest Glove [1]',
          "Typhon's Skin [1]",
          "Marraco's Skin [1]",
          'Fighter Gloves [1]',
        ],
      },
      { label: 'วัตถุดิบพิเศษ', rate: '19.40%', tone: 'azure', items: plusStones },
      { label: 'ระดับทั่วไป (ของใช้งาน)', rate: '38.81%', tone: 'slate', items: commonOcp },
    ],
  },
  {
    id: 'ocp-5',
    name: 'OCP EEG 5',
    tiers: [
      {
        label: 'SSR',
        rate: '1.49%',
        tone: 'gold',
        items: ['Cylinder Boots', 'Shield Ring [1]', 'Abyss Dress', 'Icefall Dress'],
      },
      {
        label: 'SR',
        rate: '11.94%',
        tone: 'violet',
        items: [
          'Protect Feathers',
          'Protect Cloth',
          'Anemos Shield',
          'Nero Shield',
          'Falconer Flute',
          'Oni Horns [1]',
        ],
      },
      {
        label: 'R',
        rate: '11.94%',
        tone: 'azure',
        items: ['Wakwak Manteau [1]', 'Phreeoni Wings [1]', 'Brooch Of Hero [1]'],
      },
      { label: 'วัตถุดิบพิเศษ', rate: '19.40%', tone: 'azure', items: plusStones },
      { label: 'ระดับทั่วไป (ของใช้งาน)', rate: '38.81%', tone: 'slate', items: commonOcp },
    ],
  },
]

export const ocpNote =
  'OCP EEG มาในรูปแบบ flash-sale กดที่ NPC แล้วเลือกได้ว่าจะจ่ายด้วยเซนีหรือแคช ไม่แยกออกเป็นตู้ใครตู้มัน'
