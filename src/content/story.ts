import type { ChapterId, Localized } from "@/lib/types";

export type Beat = {
  id: string;
  chapter: ChapterId;
  title: Localized;
  body: Localized;
  whisper?: Localized;
};

// Temporary Thai-first drafts. English copy is written in the parallel `en` map below
// so the two languages stay line-by-line aligned while the story is being edited.
const drafts: Array<{
  id: string;
  chapter: ChapterId;
  th: [string, string, string?];
  en: [string, string, string?];
}> = [
  // ── PROLOGUE ─────────────────────────────────────────────────────────────
  {
    id: "P-00",
    chapter: "prologue",
    th: [
      "24 ธันวาคม 2026 · 23:41",
      "รถไฟฟ้าคันสุดท้ายพาคุณกลับมาถึงสถานีใกล้บ้าน เมืองทั้งเมืองสว่างด้วยไฟคริสต์มาส แต่คุณกลับรู้สึกว่าคืนนี้เป็นคืนธรรมดาอีกคืนหนึ่ง",
      "บางทีคริสต์มาสอาจไม่ได้อยู่ที่ถนนสายนี้",
    ],
    en: [
      "24 December 2026 · 23:41",
      "The last train carries you home. The whole city is lit up for Christmas, but tonight feels like just another night.",
      "Perhaps Christmas is not on this street at all.",
    ],
  },
  {
    id: "P-01",
    chapter: "prologue",
    th: [
      "ห้องที่ยังไม่ได้ประดับ",
      "ในมือคุณมีกล่องใบหนึ่งที่หยิบติดมาด้วยทุกครั้งที่ย้ายบ้าน แต่ไม่เคยเปิดมันเลย",
      "XMAS · 2019",
    ],
    en: [
      "A Room Still Undecorated",
      "You carry a box that has followed you through every move, yet you have never opened it.",
      "XMAS · 2019",
    ],
  },
  {
    id: "P-02",
    chapter: "prologue",
    th: [
      "ข้อความที่ยังไม่ได้ตอบ",
      "โทรศัพท์สั่นไม่หยุด กลุ่มเพื่อนส่งสติกเกอร์ต้นคริสต์มาสมาทักทาย คุณพิมพ์ว่า “Merry Christmas นะ” แล้วลบออก",
      "ทำไมคำง่าย ๆ ถึงส่งยากจัง",
    ],
    en: [
      "Messages Left Unanswered",
      "Your phone keeps buzzing. The group chat is full of Christmas stickers. You type “Merry Christmas” and delete it.",
      "Why is such a simple sentence so hard to send?",
    ],
  },
  {
    id: "P-03",
    chapter: "prologue",
    th: [
      "กล่องที่ฝุ่นจับ",
      "ข้างในมีลูกแก้วหิมะเก่า ๆ กับตะเกียงทองเหลืองเล็ก ๆ ที่คุณยายเคยวางไว้ริมหน้าต่างทุกเดือนธันวาคม",
      "ยายบอกว่ามันไม่ใช่ตะเกียงธรรมดา",
    ],
    en: [
      "The Dusty Box",
      "Inside are an old snow globe and a small brass lantern your grandmother kept by the window every December.",
      "She always said it was not an ordinary lantern.",
    ],
  },
  {
    id: "P-04",
    chapter: "prologue",
    th: [
      "จดหมายที่ไม่เคยเปิด",
      "ใต้ตะเกียงมีซองจดหมายสีครีม เขียนชื่อคุณด้วยลายมือที่คุณจำได้ดี ยังไม่ถูกเปิดแม้แต่ครั้งเดียว",
      "ถึงคนที่ลืมไปแล้วว่าตัวเองเคยฝันอะไร",
    ],
    en: [
      "The Letter Never Opened",
      "Under the lantern is a cream envelope, your name written in handwriting you would know anywhere. It has never been opened.",
      "To the one who has forgotten what they once dreamed.",
    ],
  },
  {
    id: "P-05",
    chapter: "prologue",
    th: [
      "เปลวไฟดวงแรก",
      "คุณยังไม่ทันได้แกะซอง ตะเกียงก็สว่างขึ้นเอง เปลวไฟสีอำพันสั่นไหวเหมือนหัวใจดวงเล็ก ๆ",
      "ลมหายใจของคุณหยุดไปชั่วขณะ",
    ],
    en: [
      "The First Flame",
      "Before you can open the envelope, the lantern lights itself. An amber flame trembles like a small heart.",
      "For a moment, you forget to breathe.",
    ],
  },
  {
    id: "P-06",
    chapter: "prologue",
    th: [
      "เสียงเคาะที่หน้าประตู",
      "สามครั้ง ไม่มีใครอยู่ตรงนั้น มีเพียงเกล็ดหิมะปลอม ๆ จากเครื่องทำหิมะบนดาดฟ้า ปลิวเข้ามาในห้อง",
      "แต่หิมะเหล่านี้เย็นจริง",
    ],
    en: [
      "Three Knocks",
      "Three knocks. No one is there — only fake snow from the rooftop machine drifting in through the door.",
      "But this snow is cold for real.",
    ],
  },
  {
    id: "P-07",
    chapter: "prologue",
    th: [
      "แขกคนแรก",
      "หญิงคนหนึ่งยืนอยู่ในมุมห้อง เสื้อคลุมของเธอเต็มไปด้วยฟิล์มภาพเก่าและผีเสื้อกลางคืนสีทอง",
      "ฉันชื่อ ECHO ฉันมาจากสิ่งที่คุณจำ",
    ],
    en: [
      "The First Guest",
      "A woman stands in the corner of the room. Her cloak is made of old film and golden moths.",
      "I am ECHO. I come from what you remember.",
    ],
  },
  {
    id: "P-08",
    chapter: "prologue",
    th: [
      "คำเชิญ",
      "คืนนี้ เราจะไปเยี่ยมคริสต์มาสสามคืนด้วยกัน อดีต ปัจจุบัน และอนาคตที่ยังไม่ถูกเขียน",
      "คุณไม่จำเป็นต้องกล้าหาญ แค่ตอบตรง ๆ ก็พอ",
    ],
    en: [
      "The Invitation",
      "Tonight we will visit three Christmases: the past, the present, and a future not yet written.",
      "You do not have to be brave. Only honest.",
    ],
  },
  {
    id: "P-09",
    chapter: "prologue",
    th: [
      "กฎเดียว",
      "เราเปลี่ยนอดีตไม่ได้ เราเปลี่ยนคนอื่นไม่ได้ เราทำได้แค่เห็น และเลือกว่าจะพาอะไรกลับไป",
      "ทุกคำตอบจะถูกจำไว้ในตะเกียง",
    ],
    en: [
      "One Rule",
      "We cannot change the past. We cannot change other people. We can only see, and choose what to carry back.",
      "Every answer will be kept in the lantern.",
    ],
  },
  {
    id: "P-10",
    chapter: "prologue",
    th: [
      "ประตูในผนัง",
      "ผนังข้างเตียงค่อย ๆ เปิดออกเป็นทางเดินยาวที่เต็มไปด้วยแสงสีอำพัน กลิ่นสนเก่าและฝนตกตอนบ่ายลอยออกมา",
      "คุณได้ยินเสียงหัวเราะของตัวเองในวัยเด็ก",
    ],
    en: [
      "The Door in the Wall",
      "The wall beside your bed opens into a long corridor of amber light. The smell of old pine and afternoon rain drifts out.",
      "You hear your own childhood laughter.",
    ],
  },
  {
    id: "P-11",
    chapter: "prologue",
    th: [
      "กลิ่นของอดีต",
      "กลิ่นขนมอบจากครัวของคุณยาย กลิ่นไม้สน กลิ่นกระดาษหนังสือเก่า ทุกอย่างชัดเจนจนเจ็บ",
      "คุณไม่ได้กลับบ้านมานานแค่ไหนแล้ว",
    ],
    en: [
      "The Scent of Then",
      "Baking from your grandmother's kitchen. Pine. Old paper. Everything is vivid enough to ache.",
      "How long has it been since you went home?",
    ],
  },
  {
    id: "P-12",
    chapter: "prologue",
    th: [
      "ก้าวแรก",
      "ECHO ยื่นมือมา ฝ่ามือของเธออุ่นเหมือนแก้วโกโก้ในคืนหนาว",
      "มาเถอะ ยังมีอีกหลายอย่างที่คุณลืมไปแล้วว่าตัวเองเคยมี",
    ],
    en: [
      "The First Step",
      "ECHO holds out her hand. Her palm is warm, like a mug of cocoa on a cold night.",
      "Come. There are things you have forgotten you once had.",
    ],
  },

  // ── ECHO ─────────────────────────────────────────────────────────────────
  {
    id: "E-00",
    chapter: "echo",
    th: [
      "คริสต์มาสปี 2011",
      "คุณยืนอยู่ในห้องนั่งเล่นของบ้านหลังเก่า ต้นคริสต์มาสสูงกว่าตัวคุณตอนสิบขวบ ไฟสีทองกะพริบช้า ๆ",
      "กล่องของขวัญที่ยังไม่ได้แกะวางอยู่ใต้ต้นไม้",
    ],
    en: [
      "Christmas 2011",
      "You are standing in the living room of your old house. The tree is taller than you were at ten. Golden lights blink slowly.",
      "Unopened presents wait under the branches.",
    ],
  },
  {
    id: "E-01",
    chapter: "echo",
    th: [
      "ต้นไม้ที่เราแต่งด้วยกัน",
      "คุณยายกำลังแขวนตุ๊กตากระดาษที่คุณทำเอง มันเบี้ยว ไม่สมมาตร แต่เธอแขวนมันไว้ที่กิ่งกลางที่สุด",
      "ของบางอย่างมีค่าที่รอยยับ ไม่ใช่ความสมบูรณ์แบบ",
    ],
    en: [
      "The Tree We Decorated Together",
      "Your grandmother hangs a paper ornament you made. It is crooked and uneven, and she places it right in the middle.",
      "Some things are precious because of their creases, not despite them.",
    ],
  },
  {
    id: "E-02",
    chapter: "echo",
    th: [
      "สมุดที่เต็มไปด้วยอนาคต",
      "บนโต๊ะมีสมุดวาดเขียนเล่มหนึ่ง เปิดไปที่ภาพเมืองที่คุณอยากสร้าง ภาพคนที่คุณอยากเป็น",
      "ตอนนั้นคุณไม่รู้ว่ามันจะยากขนาดนี้",
    ],
    en: [
      "A Notebook Full of Futures",
      "On the table is a sketchbook open to a city you wanted to build, a person you wanted to become.",
      "You had no idea then how hard it would be.",
    ],
  },
  {
    id: "E-03",
    chapter: "echo",
    th: [
      "คำถามที่ยังไม่มีคำตอบ",
      "คุณยายเคยถามว่าถ้าหนึ่งหน้าของชีวิตเป็นหน้ากระดาษว่าง คุณจะเขียนอะไรลงไป",
      "คุณตอบไม่ได้ในตอนนั้น และวันนี้ก็ยังตอบไม่ได้",
    ],
    en: [
      "A Question Without an Answer",
      "Your grandmother once asked: if one page of your life were blank, what would you write on it?",
      "You could not answer then. You still cannot answer tonight.",
    ],
  },
  {
    id: "E-04",
    chapter: "echo",
    th: [
      "ครัวที่ไม่มีวันเงียบ",
      "เสียงหัวเราะดังมาจากครัว กลิ่นคุกกี้และซอสแอปเปิลอบอวลไปทั้งบ้าน คุณอยากหยุดเวลานี้ไว้",
      "ECHO แตะไหล่คุณเบา ๆ “ความทรงจำไม่เคยหยุด แต่เราหยุดมองมันได้”",
    ],
    en: [
      "A Kitchen That Was Never Quiet",
      "Laughter spills from the kitchen. Cookies and apple sauce fill the whole house. You want to stop time here.",
      "ECHO touches your shoulder. “Memories never stop. We can only stop and look.”",
    ],
  },
  {
    id: "E-05",
    chapter: "echo",
    th: [
      "ของที่เลือกเก็บ",
      "ในกล่องเก่ามีการ์ดใบเล็ก ๆ ที่คุณยายเขียนไว้ “สำหรับวันที่หนูกลัวการเริ่มต้นใหม่”",
      "คุณลืมไปแล้วว่าตัวเองเคยเก็บมันอย่างตั้งใจ",
    ],
    en: [
      "The Things We Choose to Keep",
      "In the old box is a small card your grandmother wrote: “For the day you are afraid to begin again.”",
      "You had forgotten you once kept it on purpose.",
    ],
  },

  {
    id: "E-06",
    chapter: "echo",
    th: [
      "จดหมายที่ซ่อนอยู่",
      "ระหว่างหน้าสมุดมีซองจดหมายพับไว้ครั้งเดียว คุณจำได้ทันที—มันคือจดหมายที่คุณเขียนถึงยายตอนสิบหก แต่ไม่กล้าส่ง",
      "ตอนนั้นคุณคิดว่ายังมีเวลาเสมอ",
    ],
    en: [
      "The Letter Hidden Between Pages",
      "Folded once between the notebook pages is a letter you wrote to your grandmother at sixteen and never dared to send.",
      "You thought there would always be time.",
    ],
  },
  {
    id: "E-07",
    chapter: "echo",
    th: [
      "ความฝันที่เปลี่ยนรูป",
      "คุณเห็นภาพวาดเมืองในสมุดเล่มนั้นจางลง เหลือเพียงเส้นดินสอที่ยังบอกเล่าเรื่องเดิมได้",
      "ความฝันอาจเปลี่ยนรูป แต่ไม่เคยหายไปจริง ๆ",
    ],
    en: [
      "A Dream That Changed Shape",
      "The city in the sketchbook has faded, but the pencil lines still tell the same story.",
      "A dream may change shape. It never truly disappears.",
    ],
  },
  {
    id: "E-08",
    chapter: "echo",
    th: [
      "ภาพถ่ายที่ซีด",
      "คุณเห็นตัวเองในคืนที่สอบไม่ผ่าน ใบหน้าที่พยายามไม่ร้องไห้หน้าห้องน้ำ ภาพนั้นยังอยู่ในกล่องความทรงจำ",
      "คุณเคยภูมิใจในความพยายามนั้นหรือยัง?",
    ],
    en: [
      "A Photograph Gone Pale",
      "You see yourself on the night you failed — the face trying not to cry outside the bathroom. That image is still in the box.",
      "Have you ever been proud of that version of you?",
    ],
  },
  {
    id: "E-09",
    chapter: "echo",
    th: [
      "กล่องดีบุก",
      "คุณเปิดกล่องดีบุกเล็ก ๆ ที่เต็มไปด้วยของที่ไม่มีประโยชน์แล้ว แต่ทุกชิ้นมีวันที่และคนอยู่ในนั้น",
      "ECHO ไม่เร่งคุณ เธอปล่อยให้คุณเลือกว่าจะเก็บอะไรไว้",
    ],
    en: [
      "The Tin Box",
      "You open a small tin full of things with no practical use, each one carrying a date and a person.",
      "ECHO does not rush you. She lets you choose what to keep.",
    ],
  },
  {
    id: "E-10",
    chapter: "echo",
    th: [
      "กลับมายังห้อง",
      "แสงอำพันค่อย ๆ จางลง ECHO ยิ้มให้คุณเป็นครั้งแรก ราวกับเธอรู้ว่าคุณเพิ่งพบอะไรบางอย่าง",
      "แล้วประตูก็เปิดอีกครั้ง ครั้งนี้มีกลิ่นโกโก้ร้อนลอยเข้ามา",
    ],
    en: [
      "Back to the Room",
      "The amber light fades. ECHO smiles at you for the first time, as if she knows what you have just found.",
      "Then the door opens again. This time, the smell of warm cocoa drifts in.",
    ],
  },

  // ── HEARTH ───────────────────────────────────────────────────────────────
  {
    id: "H-00",
    chapter: "hearth",
    th: [
      "กลับสู่คืนนี้",
      "ห้องเดิม เมืองเดิม แต่ทุกอย่างดูต่างออกไป คุณเห็นแสงไฟในหน้าต่างห้องตรงข้าม มีคนกำลังตั้งโต๊ะอาหาร",
      "HEARTH ยืนอยู่ข้างประตู ในมือถือถ้วยโกโก้สองถ้วย",
    ],
    en: [
      "Back to Tonight",
      "The same room, the same city — but everything looks different. Across the street, someone is setting a table.",
      "HEARTH stands by the door, holding two cups of cocoa.",
    ],
  },
  {
    id: "H-01",
    chapter: "hearth",
    th: [
      "โต๊ะที่ยังมีที่ว่าง",
      "ป้าเจ้าของร้านข้าวต้มชั้นล่างตั้งโต๊ะไว้เจ็ดที่ ทั้งที่ลูก ๆ ยังกลับมาไม่ครบ เธอยังคงเว้นที่ว่างไว้หนึ่งที่เสมอ",
      "ที่ว่างไม่ใช่ความว่างเปล่า มันคือความหวัง",
    ],
    en: [
      "A Table With Room",
      "Downstairs, the auntie who runs the rice shop sets seven places even though not all her children are home. She always leaves one empty.",
      "An empty seat is not emptiness. It is hope.",
    ],
  },
  {
    id: "H-02",
    chapter: "hearth",
    th: [
      "คนที่อยู่ข้าง ๆ",
      "พนักงานรักษาความปลอดภัยของคอนโดกำลังกินข้าวกล่องคนเดียว เขาโบกมือให้คุณเหมือนทุกคืน",
      "คุณเพิ่งสังเกตว่าชื่อของเขาคือ “ลุงหนวด”",
    ],
    en: [
      "The People Beside Us",
      "The condo security guard is eating a boxed dinner alone. He waves at you the way he does every night.",
      "You have only just noticed that everyone calls him Uncle Whiskers.",
    ],
  },
  {
    id: "H-03",
    chapter: "hearth",
    th: [
      "ความใจดีเล็ก ๆ",
      "เด็กส่งอาหารยื่นถุงให้คุณพร้อมรอยยิ้ม “พี่ครับ ข้างนอกหนาวมาก กินอะไรอุ่น ๆ นะครับ”",
      "คุณไม่รู้จักเขาเลย แต่คืนนี้คุณรู้สึกว่ามีคนเห็นคุณ",
    ],
    en: [
      "Small Kindness",
      "The delivery rider hands you your bag with a smile. “It's freezing out here. Eat something warm, okay?”",
      "You do not know him at all, but tonight you feel seen.",
    ],
  },

  {
    id: "H-04",
    chapter: "hearth",
    th: [
      "ของขวัญที่ให้ไม่ได้",
      "HEARTH พาคุณไปดูชั้นวางของขวัญที่ยังไม่ได้แกะในห้องของคนอื่น บางชิ้นถูกซื้อไว้ตั้งแต่ปีที่แล้ว",
      "ของขวัญบางอย่างไม่ได้รอให้ถูกเปิด มันรอให้เรากล้าส่ง",
    ],
    en: [
      "The Gift You Cannot Give",
      "HEARTH shows you a shelf of unopened presents in someone else's room. Some were bought last year.",
      "Some gifts are not waiting to be opened. They are waiting for us to be brave enough to give them.",
    ],
  },
  {
    id: "H-05",
    chapter: "hearth",
    th: [
      "คนที่ถูกทิ้งไว้ข้างหลัง",
      "คุณเห็นเพื่อนเก่าคนหนึ่งนั่งคนเดียวในร้านอาหารที่เคยเต็มไปด้วยเสียงหัวเราะ เขายังเก็บที่นั่งของคุณไว้",
      "คุณไม่เคยรู้ว่าเขารออยู่",
    ],
    en: [
      "The One Left Behind",
      "You see an old friend sitting alone in a restaurant that used to be full of laughter. He still keeps your seat.",
      "You never knew he was waiting.",
    ],
  },
  {
    id: "H-06",
    chapter: "hearth",
    th: [
      "ไฟที่ไม่มีวันดับ",
      "HEARTH เล่าให้ฟังว่าตัวเธอเคยเป็นคนที่กลัวความหนาวจนไม่กล้าเข้าใกล้ใคร",
      "แต่ไฟจะติดได้ก็ต่อเมื่อมีคนกล้าเอามือเข้าไปใกล้",
    ],
    en: [
      "A Fire That Never Goes Out",
      "HEARTH tells you she once feared the cold so much that she kept away from everyone.",
      "But a fire can only catch when someone dares to bring their hands close.",
    ],
  },
  {
    id: "H-07",
    chapter: "hearth",
    th: [
      "ที่โต๊ะอาหาร",
      "คุณนั่งลงที่โต๊ะของป้าเจ้าของร้านข้าวต้ม มีชามข้าวต้มร้อน ๆ วางอยู่ตรงหน้าคุณโดยที่คุณไม่ได้สั่ง",
      "“กินก่อนสิลูก คืนนี้ไม่มีใครควรกินข้าวคนเดียว”",
    ],
    en: [
      "At the Table",
      "You sit at the rice-shop auntie's table. A hot bowl appears in front of you without you ordering it.",
      "“Eat first, child. Nobody should eat alone tonight.”",
    ],
  },
  {
    id: "H-08",
    chapter: "hearth",
    th: [
      "คำขอบคุณ",
      "คุณบอกขอบคุณลุงหนวดที่เฝ้าประตูทุกคืน เขาชะงักเล็กน้อยก่อนจะยิ้มกว้างจนตาหยี",
      "คุณเพิ่งรู้ว่าคำขอบคุณธรรมดา ๆ ทำให้คืนของใครคนหนึ่งสว่างขึ้นได้",
    ],
    en: [
      "Thank You",
      "You thank Uncle Whiskers for guarding the gate every night. He pauses, then smiles so widely his eyes disappear.",
      "You realize a simple thank-you can brighten someone's whole night.",
    ],
  },
  {
    id: "H-09",
    chapter: "hearth",
    th: [
      "ก้าวต่อไป",
      "HEARTH เป่าโกโก้ให้เย็นลงก่อนส่งให้คุณ ไฟในร้านค่อย ๆ หรี่ลงจนเหลือเพียงเงาสีเงิน",
      "“ถึงคิวของอนาคตแล้ว” เธอพูดเบา ๆ",
    ],
    en: [
      "The Next Step",
      "HEARTH blows on your cocoa to cool it before handing it over. The lights in the shop dim to silver.",
      "“It is the future's turn now,” she says softly.",
    ],
  },

  // ── HUSH ─────────────────────────────────────────────────────────────────
  {
    id: "U-00",
    chapter: "hush",
    th: [
      "คริสต์มาสปี 2036",
      "เมืองเดิมแต่เงียบกว่าเดิม ตึกใหม่สูงขึ้น ผู้คนเดินเร็วขึ้น คุณยืนอยู่หน้าคอนโดหลังเดิม",
      "ประตูถูกเปลี่ยนแล้ว แต่ความรู้สึกคุ้นเคยยังอยู่",
    ],
    en: [
      "Christmas 2036",
      "The same city, quieter. New towers, faster people. You stand outside the same condo.",
      "The door has changed. The familiarity has not.",
    ],
  },
  {
    id: "U-01",
    chapter: "hush",
    th: [
      "ห้องที่เงียบกว่าเดิม",
      "ในห้องมีต้นคริสต์มาสเล็ก ๆ ต้นหนึ่ง ไฟติดเพียงครึ่งเดียว กล่องของขวัญไม่มีชื่อใคร",
      "HUSH ไม่พูดอะไร เธอแค่ชี้ไปที่โทรศัพท์ที่หน้าจอไม่สว่าง",
    ],
    en: [
      "A Quieter Room",
      "A small tree stands in the room, half its lights dead. The presents have no names on them.",
      "HUSH says nothing. She only points at your phone, its screen dark.",
    ],
  },
  {
    id: "U-02",
    chapter: "hush",
    th: [
      "สถานีถัดไป",
      "คุณเห็นตัวเองกำลังขึ้นรถไฟฟ้าอีกครั้ง ไปทำงานเดิม กลับห้องเดิม วนซ้ำจนจำไม่ได้ว่าครั้งสุดท้ายที่ตื่นเต้นคือเมื่อไร",
      "อนาคตไม่ได้น่ากลัวเพราะมันมืด แต่มันน่ากลัวเพราะมันคุ้นเคย",
    ],
    en: [
      "The Next Station",
      "You watch yourself board the train again, go to the same job, return to the same room — looping until you cannot remember the last time you felt excited.",
      "The future is frightening not because it is dark, but because it is familiar.",
    ],
  },
  {
    id: "U-03",
    chapter: "hush",
    th: [
      "หน้าต่างแห่งความเป็นไปได้",
      "HUSH เปิดหน้าต่างบานหนึ่ง เมืองทั้งเมืองกลายเป็นกระจก คุณเห็นตัวเองในหลายเวอร์ชัน บางคนหัวเราะ บางคนร้องไห้",
      "ทุกเวอร์ชันล้วนเริ่มต้นจากคืนนี้",
    ],
    en: [
      "The Window of Possibilities",
      "HUSH opens a window. The city becomes a mirror. You see many versions of yourself — some laughing, some crying.",
      "Every version begins tonight.",
    ],
  },
  {
    id: "U-04",
    chapter: "hush",
    th: [
      "ความกลัวในความมืด",
      "คุณเห็นความกลัวของตัวเองชัดเจนขึ้น เรากลัวการถูกทิ้ง กลัวการผิดหวัง กลัวการเริ่มต้นใหม่แล้วล้มเหลว",
      "แต่ความกลัวเหล่านั้นไม่เคยตัวใหญ่เท่าที่เราคิด",
    ],
    en: [
      "The Fear in the Dark",
      "Your fears become visible: fear of being left, of disappointing, of beginning again and failing.",
      "But none of them are as large as they feel.",
    ],
  },
  {
    id: "U-05",
    chapter: "hush",
    th: [
      "ตะเกียงที่ถูกส่งคืน",
      "HUSH ยื่นตะเกียงคืนให้คุณ เปลวไฟดวงเล็ก ๆ สะท้อนอยู่ในดวงตาของคุณ",
      "ไม่มีใครเดินแทนคุณได้ แต่คุณไม่จำเป็นต้องเดินคนเดียว",
    ],
    en: [
      "The Lantern Returned",
      "HUSH returns the lantern. Its small flame reflects in your eyes.",
      "No one can walk for you. But you do not have to walk alone.",
    ],
  },
  {
    id: "U-06",
    chapter: "hush",
    th: [
      "อนาคตที่ยังเขียนได้",
      "หน้าต่างกระจกแตกออกเป็นเกล็ดแสง ภาพอนาคตที่คุณเห็นค่อย ๆ จางหาย เหลือเพียงหน้ากระดาษว่างเปล่า",
      "คุณกำปากกาไว้ในมือโดยไม่รู้ตัว",
    ],
    en: [
      "A Future Still Being Written",
      "The mirror shatters into flecks of light. The futures fade, leaving only a blank page.",
      "You realize your hand is already holding a pen.",
    ],
  },
  {
    id: "U-07",
    chapter: "hush",
    th: [
      "เสียงของคุณเอง",
      "HUSH ดึงฮู้ดลง เธอคือคุณในอีกสิบปี ข้างหลังคุณมีรอยยิ้มที่อ่อนโยนและรอยคล้ำใต้ตา",
      "ฉันไม่ใช่คำตอบ ฉันเป็นเพียงเสียงที่คุณจะได้ยินถ้าคุณหยุดฟังตัวเอง",
    ],
    en: [
      "Your Own Voice",
      "HUSH lowers her hood. She is you, ten years older — a gentler smile, darker circles under her eyes.",
      "I am not the answer. I am only the voice you will hear if you stop to listen.",
    ],
  },
  {
    id: "U-08",
    chapter: "hush",
    th: [
      "แสงสุดท้าย",
      "เธอโอบกอดคุณเบา ๆ ก่อนจะกลายเป็นแสงสีเงินที่ลอยกลับเข้าไปในตะเกียง",
      "จำไว้นะ อนาคตไม่ใช่สิ่งที่รอคุณอยู่ แต่เป็นสิ่งที่คุณสร้าง",
    ],
    en: [
      "The Last Light",
      "She hugs you gently before dissolving into silver light that flows back into the lantern.",
      "Remember: the future is not waiting for you. It is something you build.",
    ],
  },
  {
    id: "U-09",
    chapter: "hush",
    th: [
      "กลับสู่ปัจจุบัน",
      "คุณลืมตาขึ้นในห้องเดิม ตะเกียงยังสว่างอยู่บนโต๊ะ นาฬิกาบอกเวลา 00:07 ของวันคริสต์มาส",
      "แต่ยังมีคำถามสุดท้ายรออยู่",
    ],
    en: [
      "Back to the Present",
      "You open your eyes in your room. The lantern still glows on the table. The clock reads 00:07 on Christmas Day.",
      "But the last questions are still waiting.",
    ],
  },

  // ── THE LAST WISH ────────────────────────────────────────────────────────
  {
    id: "F-00",
    chapter: "final",
    th: [
      "คืนสุดท้าย",
      "ตะเกียงวางของขวัญสามชิ้นไว้ตรงหน้าคุณ: ความทรงจำหนึ่งชิ้น ความอบอุ่นหนึ่งดวง และอนาคตหนึ่งหน้า",
      "คุณต้องเลือกว่าจะพาอะไรกลับไป",
    ],
    en: [
      "The Last Night",
      "The lantern has left three gifts before you: one memory, one warmth, one page of the future.",
      "You must choose what to carry back.",
    ],
  },
  {
    id: "F-01",
    chapter: "final",
    th: [
      "คำอธิษฐานสุดท้าย",
      "ECHO HEARTH และ HUSH ยืนล้อมคุณอยู่ในแสงที่ต่างกัน ทั้งสามคนไม่เคยถามว่าคุณเป็นใคร",
      "พวกเขาแค่ถามว่าคุณอยากเป็นใคร",
    ],
    en: [
      "The Last Wish",
      "ECHO, HEARTH, and HUSH stand around you in different kinds of light. None of them ever asked who you are.",
      "They only asked who you want to be.",
    ],
  },
  {
    id: "F-02",
    chapter: "final",
    th: [
      "คนที่เรารัก",
      "คุณนึกถึงใบหน้าของคนที่คุณยังไม่ได้โทรหา คนที่คุณคิดว่าจะมีเวลาเสมอ",
      "บางครั้งคำว่า “ไว้ก่อน” ก็กินเวลาทั้งชีวิต",
    ],
    en: [
      "The People We Love",
      "You think of the faces you have not called, the people you assumed there would always be time for.",
      "Sometimes “later” can swallow a whole life.",
    ],
  },
  {
    id: "F-03",
    chapter: "final",
    th: [
      "ตัวตนที่อยากเป็น",
      "คุณเห็นตัวเองในกระจก ไม่ใช่คนที่สมบูรณ์แบบ แต่เป็นคนที่ยังเลือกจะเริ่มต้นใหม่อีกครั้ง",
      "และครั้งนี้ คุณไม่กลัวที่จะเห็นตัวเอง",
    ],
    en: [
      "The Person You Want to Be",
      "You see yourself in the glass — not perfect, but still choosing to begin again.",
      "And this time, you are not afraid to look.",
    ],
  },
  {
    id: "F-04",
    chapter: "final",
    th: [
      "ของขวัญที่แท้จริง",
      "ของขวัญทั้งสามชิ้นรวมกันเป็นแสงดวงเดียว มันไม่ใช่สิ่งของ แต่มันคือสิ่งที่คุณมีอยู่แล้ว",
      "คริสต์มาสไม่ได้เพิ่มอะไรเข้ามา มันแค่ทำให้คุณเห็น",
    ],
    en: [
      "The Real Gift",
      "The three gifts merge into one light. It is not an object. It is something you already had.",
      "Christmas does not add anything. It only helps you see.",
    ],
  },
  {
    id: "F-05",
    chapter: "final",
    th: [
      "คำตอบสุดท้าย",
      "ตะเกียงสว่างขึ้นเป็นครั้งสุดท้าย เปลวไฟหมุนช้า ๆ ก่อนจะก่อตัวเป็นสัญลักษณ์หนึ่งเดียว",
      "นั่นคือ Christmas Soul ของคุณ",
    ],
    en: [
      "The Final Answer",
      "The lantern brightens one last time. The flame turns slowly and forms a single emblem.",
      "It is your Christmas Soul.",
    ],
  },
  {
    id: "F-06",
    chapter: "final",
    th: [
      "ก่อนรุ่งสาง",
      "คุณได้ยินเสียงไก่ตัวแรกของเช้าวันคริสต์มาส แสงสีฟ้าอ่อน ๆ ซึมผ่านผ้าม่าน",
      "ทุกอย่างยังเหมือนเดิม แต่คุณไม่เหมือนเดิมแล้ว",
    ],
    en: [
      "Before Dawn",
      "You hear the first bird of Christmas morning. Pale blue light seeps through the curtains.",
      "Everything is the same. You are not.",
    ],
  },
  {
    id: "F-07",
    chapter: "final",
    th: [
      "แสงที่ติดตัว",
      "ตะเกียงดับลง แต่มีแสงเล็ก ๆ ดวงหนึ่งยังอยู่ในอกของคุณ มันจะสว่างขึ้นทุกครั้งที่คุณเลือกความรักแทนความกลัว",
      "นี่คือจุดเริ่มต้น ไม่ใช่จุดจบ",
    ],
    en: [
      "A Light That Stays",
      "The lantern goes out, but a small light remains in your chest. It will brighten every time you choose love over fear.",
      "This is a beginning, not an ending.",
    ],
  },

  // ── EPILOGUE ─────────────────────────────────────────────────────────────
  {
    id: "EP-00",
    chapter: "epilogue",
    th: [
      "เช้าวันคริสต์มาส · 06:12",
      "เมืองยังเงียบ รถไฟฟ้ายังไม่เริ่มวิ่ง ไข่ดาวบนกระทะส่งเสียงเบา ๆ",
      "คุณเปิดหน้าต่างรับลมหนาวปี 2026",
    ],
    en: [
      "Christmas Morning · 06:12",
      "The city is still quiet. The trains have not started. An egg sizzles softly in the pan.",
      "You open the window to the cold 2026 air.",
    ],
  },
  {
    id: "EP-01",
    chapter: "epilogue",
    th: [
      "ห้องที่อบอุ่น",
      "คุณแขวนตุ๊กตากระดาษที่ทำจากกระดาษเหลือใช้ไว้ที่ขอบหน้าต่าง มันเบี้ยวเหมือนเดิม",
      "แต่มันทำให้ห้องดูเป็นบ้านขึ้นมาทันที",
    ],
    en: [
      "A Warmer Room",
      "You hang a paper ornament made from scrap by the window. It is still crooked.",
      "But somehow the room feels like home now.",
    ],
  },
  {
    id: "EP-02",
    chapter: "epilogue",
    th: [
      "ข้อความที่ส่งไป",
      "คุณพิมพ์ข้อความถึงคนที่ไม่ได้คุยด้วยนาน “Merry Christmas นะ คิดถึงอยู่” แล้วกดส่งก่อนจะเปลี่ยนใจ",
      "ปลายสายตอบกลับมาภายในสิบวินาที",
    ],
    en: [
      "The Message Sent",
      "You text someone you have not spoken to in a long time: “Merry Christmas. I've been thinking of you.” You hit send before you can change your mind.",
      "A reply arrives within ten seconds.",
    ],
  },
  {
    id: "EP-03",
    chapter: "epilogue",
    th: [
      "คริสต์มาสที่อยู่ข้างใน",
      "คริสต์มาสไม่ได้รออยู่ที่ปลายทาง มันไม่ได้อยู่ในกล่องของขวัญหรือไฟประดับ",
      "มันอยู่ในตัวคุณเสมอ — และคืนนี้ คุณได้กลับมาเจอมันอีกครั้ง",
    ],
    en: [
      "The Christmas Within",
      "Christmas was never waiting at a destination. It was never in a box or a string of lights.",
      "It has always been within you — and tonight, you found your way back to it.",
    ],
  },
];

export const BEATS: Record<string, Beat> = Object.fromEntries(
  drafts.map((draft) => [
    draft.id,
    {
      id: draft.id,
      chapter: draft.chapter,
      title: { th: draft.th[0], en: draft.en[0] },
      body: { th: draft.th[1], en: draft.en[1] },
      ...(draft.th[2]
        ? { whisper: { th: draft.th[2], en: draft.en[2] ?? "" } }
        : {}),
    } satisfies Beat,
  ]),
);

// ── PROLOGUE (12 low-fi screens, follows the wireframe exactly) ────────────
export type PrologueScene = {
  id: string;
  kind: "phone" | "news" | "chat" | "alert" | "art" | "name" | "letter" | "chapter" | "tiles" | "ticket" | "clock" | "ornaments" | "reveal";
  title: string;
  label?: string;
  sub?: string;
  caption?: string;
  tiles?: string[];
  passenger?: boolean;
  time?: string;
  signature?: string;
  note?: string;
  button?: string;
};

export const PROLOGUE_SCENES: PrologueScene[] = [
  { id: "PS-01", kind: "phone", title: "Phone lights up", note: "จากดำไปเป็นหน้าจอที่สว่างขึ้น" },
  { id: "PS-02", kind: "news", title: "News feed", note: "การ์ด 3 ใบเลื่อนขึ้นทีละใบ แตะเพื่อเร่ง" },
  { id: "PS-03", kind: "chat", title: "Friends chat", note: "ข้อความ 3 ฟองเด้งขึ้น" },
  { id: "PS-04", kind: "alert", title: "Emergency alert" },
  { id: "PS-05", kind: "art", title: "The window", label: "IMG_01 · The window", note: "วิวเมืองกรุงเทพ" },
  { id: "PS-06", kind: "art", title: "The window", label: "IMG_01 · The window · Close-up", note: "วิวเมืองกรุงเทพ Zoom-In" },
  { id: "PS-07", kind: "name", title: "The letter arrives", label: "Envelope · IMG_02", note: "ซองจดหมายลอยเข้ามา", button: "Continue" },
  { id: "PS-08", kind: "art", title: "The letter arrives", label: "IMG_02 + IMG_01 · The letter arrives", note: "ซองจดหมายลอยเข้ามา" },
  { id: "PS-09", kind: "art", title: "The envelope", label: "IMG_02 · The envelope", note: "ปุ่ม OPEN THE LETTER เสียงกระดาษ", button: "OPEN THE LETTER" },
  { id: "PS-10", kind: "letter", title: "The letter", note: "พิมพ์ดีดทีละบรรทัด ปุ่ม Continue ท้าย จดหมาย", button: "Continue" },
  { id: "PS-11", kind: "art", title: "The elevator", label: "IMG_03 · The elevator", note: "ปุ่ม Step inside · ประตูปิด ตัดดำ", button: "Step inside" },
  { id: "PS-12", kind: "art", title: "The elevator", label: "IMG_03 · The elevator · Close-up", note: "ปุ่ม Step inside · ประตูปิด ตัดดำ", button: "Step inside" },
];

// ── CHAPTER I · ECHO ──────────────────────────────────────────────────────
export const ECHO_SCENES: PrologueScene[] = [
  { id: "PS-E01", kind: "chapter", title: "ECHO", label: "CHAPTER I", sub: "The Things That Never Left", note: "Chapter title card before the next scene." },
  { id: "PS-E02", kind: "art", title: "The street", label: "Scene · The street" },
  { id: "PS-E03", kind: "art", title: "The sign", label: "Shop sign", note: "เสียงกระดิ่งร้าน · คำบรรยาย [A bell rings]" },
  { id: "PS-E04", kind: "art", title: "Inside the shop", label: "IMG_04 · Inside the shop", note: "ฝุ่นลอย แสงตะเกียงสั่นเบา ๆ" },
  { id: "PS-E05", kind: "art", title: "Meet ECHO", label: "IMG_04 · Meet ECHO", caption: "ECHO — The Keeper of Whispers", note: "ป้ายชื่อ ECHO — The Keeper of Whispers" },
  { id: "PS-E06", kind: "art", title: "The blank book", label: "Blank book", note: "เปลี่ยนเป็นหน้ากระดาษเปล่า" },
  { id: "PS-E07", kind: "tiles", title: "Childhood drawings", tiles: ["House", "Airship", "Astronaut", "Stage"], note: "บ้าน เรือเหาะ นักบินอวกาศ เวที เผยทีละ ภาพแบบลายเส้น" },
  { id: "PS-E08", kind: "art", title: "Letter between the pages", label: "IMG_05 · Letter between the pages", note: "แตะเพื่อพลิกจดหมายหน้า–หลัง", button: "Tap to flip the letter" },
  { id: "PS-E09", kind: "art", title: "The memory pages", label: "Scene · The memory pages", note: "พลิกเร็วขึ้นเรื่อย ๆ มีเสียงพลิกหน้า" },
  { id: "PS-E10", kind: "art", title: "The last page", label: "Scene · The last page" },
  { id: "PS-E11", kind: "art", title: "Leaving the shop", label: "IMG_04 · Leaving the shop", note: "เสียงกระดิ่ง ละลายเป็นหิมะขาว" },
];

// ── CHAPTER II · HEARTH ───────────────────────────────────────────────────
export const HEARTH_SCENES: PrologueScene[] = [
  { id: "PS-H01", kind: "chapter", title: "HEARTH", label: "CHAPTER II", sub: "The Warmth We Share", note: "Chapter title card before the next scene." },
  { id: "PS-H02", kind: "art", title: "The Christmas market", label: "IMG_06 · The Christmas market", note: "ละลายจากถนนหิมะ ไฟประดับระยิบ" },
  { id: "PS-H03", kind: "art", title: "The Christmas market", label: "IMG_06 · The Christmas market · Close-up", note: "ละลายจากถนนหิมะ ไฟประดับระยิบ" },
  { id: "PS-H04", kind: "art", title: "Meet HEARTH", label: "IMG_06 · Meet HEARTH", caption: "HEARTH", note: "ป้ายชื่อ เสียงกระดิ่งเล็ก" },
  { id: "PS-H05", kind: "art", title: "A place at the table", label: "Empty chair at the table", note: "สปอตไลต์ค่อย ๆ รวมที่เก้าอี้ว่าง" },
  { id: "PS-H06", kind: "tiles", title: "The little kindness", tiles: ["Candy", "Map", "Umbrella"], note: "การ์ดลูกอม แผนที่ ร่ม ปรากฏทีละใบ" },
  { id: "PS-H07", kind: "tiles", title: "The gift shop", tiles: ["Gold", "Red", "Silver", "Blue", "Green"], note: "ทอง แดง เงิน น้ำเงิน เขียว" },
  { id: "PS-H08", kind: "art", title: "The stage", label: "IMG_06 · The stage", note: "ไฟเวทีกะพริบ เสียงเด็กร้องเพลง" },
  { id: "PS-H09", kind: "art", title: "The one behind the crowd", label: "IMG_07 · The one behind the crowd", note: "เพลงค่อย ๆ เบาลง ฟ้าเย็นรอบตัวบุคคล" },
  { id: "PS-H10", kind: "art", title: "Leaving the market", label: "IMG_06 · Leaving the market", note: "ไฟดับทีละดวง แสงหัวใจนำไปทางออก" },
  { id: "PS-H11", kind: "art", title: "The last train sign", label: "Scene · The last train sign", note: "ป้าย LAST TRAIN กะพริบ เสียงบันได เลื่อน" },
];

// ── CHAPTER III · HUSH ────────────────────────────────────────────────────
export const HUSH_SCENES: PrologueScene[] = [
  { id: "PS-U01", kind: "chapter", title: "HUSH", label: "CHAPTER III", sub: "The Stars Unwritten", note: "Chapter title card before the next scene." },
  { id: "PS-U02", kind: "art", title: "The platform", label: "IMG_08 · The platform", note: "ไฟเพดานกะพริบ เสียงประกาศพร้อมคำ บรรยาย" },
  { id: "PS-U03", kind: "art", title: "Meet HUSH", label: "IMG_08 · Meet HUSH", caption: "HUSH", note: "ป้ายชื่อ เกล็ดหิมะลอยรอบตัว" },
  { id: "PS-U04", kind: "ticket", title: "The ticket", passenger: true, note: "ONE WAY, DESTINATION UNKNOWN ·\nตั๋วย่อเป็นไอคอนที่มุมจอ" },
  { id: "PS-U05", kind: "art", title: "The train moves", label: "IMG_09 · The train moves", note: "ป้าย NEXT STATION: UNKNOWN" },
  { id: "PS-U06", kind: "art", title: "The window of possibilities", label: "IMG_09 · The window of possibilities", note: "เที่ยวต่างแดน งานสร้างสรรค์ บ้าน ห้อง เงียบ ค่อย ๆ เฟดสลับกัน" },
  { id: "PS-U07", kind: "art", title: "The dark tunnel", label: "IMG_09 · The dark tunnel", note: "ข้อความลายมือ 4 บรรทัด แล้วเงาผู้เล่น มีแต่เสียงล้อรถไฟ" },
  { id: "PS-U08", kind: "ticket", title: "The ticket in your hand", note: "ช่องว่างเรืองแสงสีขาวทอง" },
  { id: "PS-U09", kind: "clock", title: "The white light and back to the room", label: "Back in the room · IMG_01", note: "นาฬิกาตัวเลขใหญ่แสง 11:47 PM" },
];

// ── FINAL CHAPTER · THE LAST WISH ─────────────────────────────────────────
export const FINAL_SCENES: PrologueScene[] = [
  { id: "PS-F01", kind: "chapter", title: "The Last Wish", label: "FINAL CHAPTER", sub: "Final Chapter", note: "Hold for approximately 3 seconds, or tap." },
  { id: "PS-F02", kind: "art", title: "The tree", label: "IMG_10 · The tree", note: "ต้นไม้เรืองแสงช้า ๆ กล้องค่อย ๆ เข้า ใกล้" },
  { id: "PS-F03", kind: "ornaments", title: "Three ornaments", label: "Tree · IMG_10", tiles: ["Star", "Heart", "Snowflake"], button: "Tap the star", note: "วงแสงทอง แดง เงินเต้นทีละชิ้น · ให้แตะ ดาว" },
  { id: "PS-F04", kind: "art", title: "The golden star", label: "IMG_10 · The golden star", note: "แสงทองขยายเหมือนพระอาทิตย์ขึ้น แล้ว นิ่งหลังคำถาม" },
  { id: "PS-F05", kind: "art", title: "The red heart", label: "IMG_10 · The red heart", note: "เงาคนรวมตัวแล้วจางไป · ไม่เลื่อน อัตโนมัติ" },
  { id: "PS-F06", kind: "art", title: "The silver snowflake", label: "IMG_10 · The silver snowflake", note: "ข้อความ 4 คำวานผ่านเป็นแสงเงิน" },
  { id: "PS-F07", kind: "letter", title: "The final letter", signature: "[Your selected wish appears here]", button: "Continue", note: "ริบบิ้นคลาย พิมพ์ดีด บรรทัดว่างเรือง แสงทอง" },
  { id: "PS-F08", kind: "clock", title: "Midnight", time: "12:00 AM", label: "Eight sparks · IMG_10", note: "ระฆัง 3 ครั้ง หิมะหยุดนิ่ง ประกาย 8 ดวง ดวงหนึ่งลอยเข้าหาผู้เล่น" },
];

// ── EPILOGUE ──────────────────────────────────────────────────────────────
export const EPILOGUE_SCENES: PrologueScene[] = [
  { id: "PS-X01", kind: "reveal", title: "Reveal", label: "Your Christmas soul", sub: "Your story has a little light to share.", button: "REVEAL YOUR CHRISTMAS SOUL", note: "ปุ่ม REVEAL YOUR CHRISTMAS SOUL" },
];

export const SCENE_BY_ID: Record<string, PrologueScene> = Object.fromEntries(
  [...PROLOGUE_SCENES, ...ECHO_SCENES, ...HEARTH_SCENES, ...HUSH_SCENES, ...FINAL_SCENES, ...EPILOGUE_SCENES].map((scene) => [scene.id, scene]),
);

export const CHAPTER_FLOW: Array<{ chapter: ChapterId; items: string[] }> = [
  {
    chapter: "prologue",
    items: PROLOGUE_SCENES.map((scene) => scene.id),
  },
  {
    chapter: "echo",
    items: ["PS-E01", "PS-E02", "PS-E03", "PS-E04", "PS-E05", "PS-E06", "Q1", "PS-E07", "Q2", "PS-E08", "PS-E09", "PS-E10", "Q3", "PS-E11"],
  },
  {
    chapter: "hearth",
    items: ["PS-H01", "PS-H02", "PS-H03", "PS-H04", "PS-H05", "PS-H06", "Q4", "PS-H07", "Q5", "PS-H08", "PS-H09", "Q6", "PS-H10", "PS-H11"],
  },
  {
    chapter: "hush",
    items: ["PS-U01", "PS-U02", "PS-U03", "PS-U04", "PS-U05", "Q7", "PS-U06", "PS-U07", "Q8", "PS-U08", "Q9", "PS-U09"],
  },
  {
    chapter: "final",
    items: ["PS-F01", "PS-F02", "PS-F03", "PS-F04", "Q10", "PS-F05", "Q11", "PS-F06", "Q12", "PS-F07", "Q13", "PS-F08"],
  },
  {
    chapter: "epilogue",
    items: ["PS-X01"],
  },
];

export type FlowItem =
  | { type: "beat"; beat: Beat }
  | { type: "scene"; scene: PrologueScene }
  | { type: "question"; questionId: string };

export const FLOW: FlowItem[] = CHAPTER_FLOW.flatMap(({ items }) =>
  items.map((item): FlowItem =>
    item.startsWith("Q")
      ? { type: "question", questionId: item }
      : item.startsWith("PS-")
        ? { type: "scene", scene: SCENE_BY_ID[item] }
        : { type: "beat", beat: BEATS[item] },
  ),
);

export const CHAPTER_LABEL: Record<ChapterId, Localized> = {
  prologue: { th: "บทนำ", en: "Prologue" },
  echo: { th: "บทที่ I · ECHO", en: "Chapter I · ECHO" },
  hearth: { th: "บทที่ II · HEARTH", en: "Chapter II · HEARTH" },
  hush: { th: "บทที่ III · HUSH", en: "Chapter III · HUSH" },
  final: { th: "บทสุดท้าย · THE LAST WISH", en: "Final Chapter · THE LAST WISH" },
  epilogue: { th: "บทส่งท้าย", en: "Epilogue" },
};
