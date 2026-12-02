import type { Soul, SoulId } from "@/lib/types";

export const SOULS: Soul[] = [
  {
    id: "fairy",
    emoji: "🧚",
    name: { th: "นางฟ้า", en: "Fairy" },
    tagline: { th: "ผู้มีความหวังและการเริ่มต้นใหม่", en: "The Hopeful Dreamer" },
    description: [
      {
        th: "คุณเชื่อเสมอว่าทุกการสิ้นสุดคือจุดเริ่มต้นของสิ่งใหม่ แม้ในวันที่ท้องฟ้ามืดครึ้ม คุณก็ยังคงมองหาแสงสว่างเล็ก ๆ ที่ซ่อนอยู่",
        en: "You believe every ending holds the seed of a new beginning, carrying quiet hope through every winter.",
      },
      {
        th: "ความหวังของคุณไม่ใช่การมองโลกในแง่ดีแบบไม่ลืมหูลืมตา แต่คือความกล้าที่จะเริ่มต้นอีกครั้ง แม้ยังไม่รู้ว่าปลายทางจะอยู่ที่ไหน",
        en: "Your hope is not blind optimism. It is the courage to begin again, even when you cannot yet see where the path leads.",
      },
    ],
    gift: {
      name: { th: "เมล็ดพันธุ์แห่งความหวัง", en: "A Seed of Hope" },
      message: {
        th: "ขอให้คุณกล้าเริ่มต้นใหม่ได้เสมอ ไม่ว่าจะผ่านฤดูหนาวมาแล้วกี่ครั้ง",
        en: "May you always find the courage to begin again, no matter how many winters you have passed through.",
      },
    },
    personalMessage: {
      th: "ไม่ว่าอดีตจะเป็นอย่างไร วันพรุ่งนี้ยังคงเป็นหน้ากระดาษว่างเปล่าที่รอให้คุณเขียนเรื่องราวใหม่ได้เสมอ",
      en: "No matter what the past held, tomorrow is still a blank page waiting for you to write a new story.",
    },
    closingNote: {
      th: "ขอให้คุณไม่สูญเสียแสงสว่างของตัวเอง",
      en: "May you never lose your light.",
    },
    palette: { ink: "#2b1a12", soft: "#f7e6c4", glow: "#f2b35c" },
  },
  {
    id: "gingerbread",
    emoji: "🏠",
    name: { th: "บ้านขนมขิง", en: "Gingerbread House" },
    tagline: { th: "พื้นที่ปลอดภัยอันอบอุ่น", en: "The Warm Sanctuary" },
    description: [
      {
        th: "คุณให้ความสำคัญกับความผูกพัน ความเข้าใจ และการเป็นบ้านที่อบอุ่นซึ่งคนที่รักสามารถกลับมาพักใจได้เสมอ",
        en: "You value belonging, deep connection, and being a steady home where loved ones can always return.",
      },
      {
        th: "คุณเก่งในการทำให้คนอื่นรู้สึกว่ามีที่ของเขา แต่บางครั้งอาจลืมถามตัวเองว่าหัวใจของคุณต้องการพักที่ไหน",
        en: "You are good at making others feel they have a place. Sometimes you forget to ask where your own heart needs to rest.",
      },
    ],
    gift: {
      name: { th: "ตะเกียงไฟอุ่นในคืนหนาว", en: "A Warm Lantern on a Cold Night" },
      message: {
        th: "ขอให้คุณมีพื้นที่ที่ปลอดภัยและผู้คนที่โอบกอดตัวตนที่แท้จริงของคุณเสมอ",
        en: "May you always have a safe place and people who embrace the real you.",
      },
    },
    personalMessage: {
      th: "ขอบคุณที่เป็นความสบายใจให้ใครหลายคน และอย่าลืมมอบความอบอุ่นนั้นให้กับหัวใจของตัวเองด้วย",
      en: "Thank you for being a comfort to so many. Don't forget to give that warmth to your own heart, too.",
    },
    closingNote: {
      th: "บ้านคือที่ที่หัวใจของคุณรู้สึกปลอดภัย",
      en: "Home is wherever your heart feels safe.",
    },
    palette: { ink: "#3a1d12", soft: "#ffe3c2", glow: "#ff9f5a" },
  },
  {
    id: "nutcracker",
    emoji: "🪖",
    name: { th: "ตุ๊กตาสับถั่ว", en: "Nutcracker" },
    tagline: { th: "หัวใจที่เข้มแข็งและเยียวยา", en: "The Resilient Heart" },
    description: [
      {
        th: "คุณก้าวผ่านเรื่องราวยากลำบากมาได้ด้วยความอดทน เรียนรู้จากอดีต และค่อย ๆ ให้อภัยตัวเองอย่างอ่อนโยน",
        en: "You face hardship with quiet strength, learning from the past and gently making peace with yourself.",
      },
      {
        th: "ความเข้มแข็งของคุณไม่ใช่การไม่รู้สึกเจ็บ แต่คือการที่ยังเลือกจะเปิดใจและเติบโตต่อ แม้บาดแผลจะยังอยู่",
        en: "Your strength is not the absence of pain. It is the choice to stay open and keep growing, even while the scars remain.",
      },
    ],
    gift: {
      name: { th: "กุญแจปลดล็อกอดีต", en: "The Key That Unlocks the Past" },
      message: {
        th: "ขอให้คุณวางความรู้สึกผิดทั้งหมดลง และโอบกอดตัวเองในวันนี้ด้วยความภูมิใจ",
        en: "May you set down every guilt and hold yourself with pride today.",
      },
    },
    personalMessage: {
      th: "คุณไม่จำเป็นต้องสมบูรณ์แบบถึงจะคู่ควรกับความรัก บาดแผลที่ผ่านมาได้หล่อหลอมให้คุณเติบโตอย่างงดงาม",
      en: "You don't have to be perfect to deserve love. The wounds you've survived have shaped you beautifully.",
    },
    closingNote: {
      th: "คืนนี้ จงอ่อนโยนกับตัวเอง",
      en: "Be gentle with yourself tonight.",
    },
    palette: { ink: "#241a2e", soft: "#ead8c8", glow: "#c98b5e" },
  },
  {
    id: "reindeer",
    emoji: "🦌",
    name: { th: "กวางเรนเดียร์", en: "Reindeer" },
    tagline: { th: "นักเดินทางผู้รักอิสระ", en: "The Free Explorer" },
    description: [
      {
        th: "คุณหลงใหลในการออกเดินทาง ค้นหาสิ่งใหม่ และกล้าก้าวออกจากกรอบเดิม ๆ เพื่อเลือกเส้นทางชีวิตด้วยตัวเอง",
        en: "You are drawn to the unknown, choosing curiosity, growth, and the courage to forge your own path.",
      },
      {
        th: "อิสรภาพของคุณไม่ใช่การหนีจากที่เดิมเสมอไป แต่คือการรู้ว่าคุณมีสิทธิ์เลือกว่าจะหยุดหรือไปต่อ",
        en: "Your freedom is not always about leaving. It is knowing you have the right to choose whether to stay or go.",
      },
    ],
    gift: {
      name: { th: "เข็มทิศแห่งอิสรภาพ", en: "The Compass of Freedom" },
      message: {
        th: "ขอให้ทุกก้าวที่คุณเลือกเดินเต็มไปด้วยการค้นพบที่น่าตื่นเต้นและเป็นตัวของตัวเอง",
        en: "May every step you choose be full of discovery and be truly your own.",
      },
    },
    personalMessage: {
      th: "โลกใบนี้กว้างใหญ่กว่ากรอบที่ใครขีดไว้ จงเชื่อมั่นในสัญชาตญาณและออกเดินทางไปในแบบที่คุณต้องการ",
      en: "The world is wider than the frames others draw. Trust your instincts and travel in the way you want.",
    },
    closingNote: {
      th: "การเดินทางที่ดีที่สุดเริ่มจากก้าวแรกที่กล้า",
      en: "The best journeys begin with one brave step.",
    },
    palette: { ink: "#0d2230", soft: "#d9f0f5", glow: "#7fd0d9" },
  },
  {
    id: "santa",
    emoji: "🎅",
    name: { th: "ซานต้า", en: "Santa" },
    tagline: { th: "ผู้ให้ที่ส่งต่อความอบอุ่น", en: "The Quiet Giver" },
    description: [
      {
        th: "ความสุขของคุณเกิดจากการได้แบ่งปัน การใส่ใจความรู้สึกเล็ก ๆ น้อย ๆ และการทำให้มั่นใจว่าไม่มีใครถูกทิ้งไว้ข้างหลัง",
        en: "Your joy comes from generosity, kindness, and making sure no one feels forgotten.",
      },
      {
        th: "คุณให้ได้มากจนบางครั้งอาจลืมว่าตัวเองก็ต้องการคนดูแลเหมือนกัน การรับความรักไม่ทำให้คุณเป็นคนเห็นแก่ตัว",
        en: "You give so much that you sometimes forget you need care too. Receiving love does not make you selfish.",
      },
    ],
    gift: {
      name: { th: "ถุงของขวัญแห่งความปรารถนาดี", en: "A Bag of Good Wishes" },
      message: {
        th: "ขอให้ความใจดีที่คุณมอบให้โลกใบนี้ สะท้อนกลับมาโอบกอดคุณอย่างอ่อนโยน",
        en: "May the kindness you give the world return to hold you gently.",
      },
    },
    personalMessage: {
      th: "ความใส่ใจเล็ก ๆ ของคุณมีความหมายต่อใครบางคนมากกว่าที่คุณคิด อย่าลืมแบ่งปันเวลาและความใจดีให้ตัวเองด้วย",
      en: "Your small acts of care mean more to someone than you know. Don't forget to share time and kindness with yourself.",
    },
    closingNote: {
      th: "ความใจดีของคุณทำให้ฤดูหนาวอุ่นขึ้น",
      en: "Your kindness makes the winter warmer.",
    },
    palette: { ink: "#2a0f12", soft: "#ffe0d6", glow: "#e85d5d" },
  },
  {
    id: "snowman",
    emoji: "⛄",
    name: { th: "มนุษย์หิมะ", en: "Snowman" },
    tagline: { th: "นักสร้างสรรค์ความมหัศจรรย์", en: "The Wonder Maker" },
    description: [
      {
        th: "คุณมองเห็นความพิเศษในสิ่งธรรมดา เต็มไปด้วยจินตนาการ และกล้าสร้างสรรค์สิ่งที่ไม่เคยมีมาก่อนให้เกิดขึ้นจริง",
        en: "You see magic in ordinary moments and dare to bring brand-new ideas into the world.",
      },
      {
        th: "ความอยากรู้อยากเห็นคือพลังของคุณ มันทำให้โลกที่คุ้นเคยกลับน่าค้นหาอีกครั้ง และทำให้คุณไม่หยุดตั้งคำถาม",
        en: "Curiosity is your power. It makes the familiar world feel explorable again and keeps you asking questions.",
      },
    ],
    gift: {
      name: { th: "ลูกแก้วหิมะแห่งจินตนาการ", en: "A Snow Globe of Imagination" },
      message: {
        th: "ขอให้คุณยังคงมองเห็นความมหัศจรรย์ในทุกวัน และสนุกกับการสร้างสรรค์สิ่งใหม่เสมอ",
        en: "May you keep seeing magic in every day and enjoy creating something new.",
      },
    },
    personalMessage: {
      th: "อย่าปล่อยให้โลกของผู้ใหญ่มาจำกัดความฝันของคุณ เพราะความช่างสงสัยและจินตนาการคือพลังวิเศษที่สุดในตัวคุณ",
      en: "Don't let the adult world limit your dreams. Curiosity and imagination are the most magical powers you have.",
    },
    closingNote: {
      th: "จงสร้างความมหัศจรรย์ในวันธรรมดาต่อไป",
      en: "Keep creating magic in ordinary days.",
    },
    palette: { ink: "#11202e", soft: "#e6f4ff", glow: "#a9d6ff" },
  },
  {
    id: "elf",
    emoji: "🧝",
    name: { th: "เอลฟ์", en: "Elf" },
    tagline: { th: "เพื่อนแท้ผู้ยืนอยู่เคียงข้าง", en: "The Steadfast Companion" },
    description: [
      {
        th: "ความซื่อสัตย์และการอยู่เคียงข้างคือนิยามของคุณ เมื่อใครสักคนต้องการที่พึ่ง คุณจะอยู่ตรงนั้นเสมอโดยไม่ต้องร้องขอ",
        en: "Loyalty and presence define you; when someone needs support, you are always there on time.",
      },
      {
        th: "คุณรักษาสัญญาและจำรายละเอียดเล็ก ๆ ของคนอื่นได้ แต่โปรดจำไว้ว่าความภักดีของคุณก็สมควรได้รับการตอบแทนเช่นกัน",
        en: "You keep promises and remember the small details about others. Remember that your loyalty deserves to be returned, too.",
      },
    ],
    gift: {
      name: { th: "ริบบิ้นแห่งคำสัญญา", en: "The Ribbon of Promise" },
      message: {
        th: "ขอให้คุณได้พบกับผู้คนที่พร้อมยืนอยู่เคียงข้างและรักษาสัญญาที่มีต่อคุณเช่นกัน",
        en: "May you find people who stand beside you and keep their promises to you, too.",
      },
    },
    personalMessage: {
      th: "การมีคุณอยู่ตรงนั้นคือของขวัญที่ล้ำค่าที่สุดสำหรับคนรอบข้าง และคุณสมควรได้รับความรักที่มั่นคงไม่แพ้กัน",
      en: "Your presence is the most precious gift to those around you, and you deserve love that is just as steady.",
    },
    closingNote: {
      th: "ขอบคุณที่อยู่ตรงนั้นเสมอ",
      en: "Thank you for always being there.",
    },
    palette: { ink: "#1c2412", soft: "#e8f0d0", glow: "#a8c86a" },
  },
  {
    id: "tree",
    emoji: "🎄",
    name: { th: "ต้นคริสต์มาส", en: "Christmas Tree" },
    tagline: { th: "แสงสว่างแห่งเสียงหัวเราะ", en: "The Joyful Spark" },
    description: [
      {
        th: "คุณเปลี่ยนวันธรรมดาให้กลายเป็นช่วงเวลาที่น่าจดจำ นำพาเสียงหัวเราะ ความสดใส และพลังบวกมาสู่ทุกคนรอบตัว",
        en: "You turn simple days into celebrations, bringing warmth, laughter, and lightness to everyone around you.",
      },
      {
        th: "ความสุขของคุณแพร่ไปถึงคนอื่นได้ง่ายมาก คุณทำให้คนอื่นกล้าผ่อนคลายและสนุกกับปัจจุบันมากขึ้น",
        en: "Your joy is contagious in the best way. You help others relax and enjoy the present moment more.",
      },
    ],
    gift: {
      name: { th: "ดาวประดับยอดสน", en: "The Star on the Tree" },
      message: {
        th: "ขอให้ชีวิตของคุณเต็มไปด้วยเหตุผลเล็ก ๆ ที่ทำให้ยิ้มได้ในทุกวัน",
        en: "May your life be full of small reasons to smile every day.",
      },
    },
    personalMessage: {
      th: "เสียงหัวเราะและความสดใสของคุณคือแสงไฟที่ทำให้ค่ำคืนของทุกคนสว่างไสว ขอให้คุณมีความสุขอย่างเต็มที่ในทุกบทของชีวิต",
      en: "Your laughter and brightness are the lights that make everyone's night brighter. Let yourself be fully happy in every chapter.",
    },
    closingNote: {
      th: "ปล่อยให้แสงของคุณส่องและหัวเราะได้อย่างอิสระ",
      en: "Let your light shine and laugh freely.",
    },
    palette: { ink: "#1b2a16", soft: "#fff4d6", glow: "#ffd166" },
  },
];

export const SOUL_BY_ID = Object.fromEntries(
  SOULS.map((soul) => [soul.id, soul]),
) as Record<SoulId, Soul>;

export const SOUL_IDS = SOULS.map((soul) => soul.id);

export const SOUL_LABEL = Object.fromEntries(
  SOULS.map((soul) => [soul.id, `${soul.emoji} ${soul.name.en}`]),
) as Record<SoulId, string>;
