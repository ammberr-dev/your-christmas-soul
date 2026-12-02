import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How The Christmas Within handles your data.",
};

export default function PrivacyPage() {
  return (
    <main className="screen">
      <div className="app-shell flex flex-1 flex-col">
        <div className="status-row">
          <span>11:47</span>
        </div>

        <article className="py-10">
          <p className="chapter-tag">Privacy</p>
          <h1 className="screen-title">ความเป็นส่วนตัว</h1>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--muted)]">
            <p>
              เกมนี้ทำงานในเบราว์เซอร์ของคุณทั้งหมด คำตอบ ชื่อ และผลลัพธ์ถูกเก็บไว้ใน{" "}
              <code className="text-[var(--ink)]">localStorage</code> บนอุปกรณ์ของคุณเท่านั้น
              เราไม่มีเซิร์ฟเวอร์ฐานข้อมูล และไม่ส่งคำตอบของคุณไปที่ใด
            </p>
            <p>
              ชื่อที่คุณกรอกเป็นทางเลือก ใช้เพียงเพื่อแสดงบนหน้าผลลัพธ์และภาพแชร์
              คุณสามารถเล่นโดยไม่ระบุชื่อได้
            </p>
            <p>
              หากมีการเปิดใช้ analytics ในอนาคต จะเป็นแบบไม่ใช้คุกกี้และไม่ระบุตัวตน
              โดยเก็บเฉพาะเหตุการณ์รวม เช่น จำนวนครั้งที่เล่นจบและการแชร์
              ไม่เก็บคำตอบรายข้อหรือชื่อ
            </p>
            <p>
              การแชร์ลิงก์ผลลัพธ์จะส่งเฉพาะรหัส Soul ใน URL ไม่มีคำตอบหรือชื่อของคุณติดไปด้วย
              เว้นแต่คุณจะเลือกใส่ชื่อเองในข้อความแชร์
            </p>
            <p className="text-xs text-[var(--muted)]">
              This experience runs entirely in your browser. Answers, name and result are stored
              in localStorage on your device. There is no database and no answer is sent to a
              server. Analytics, if enabled later, will be cookieless and aggregate-only.
            </p>
          </div>

          <a className="btn-ghost mt-8" href="/">
            กลับหน้าแรก · Home
          </a>
        </article>
      </div>
    </main>
  );
}
