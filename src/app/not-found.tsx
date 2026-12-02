export default function NotFound() {
  return (
    <main className="screen">
      <div className="app-shell flex flex-1 flex-col">
        <div className="status-row">
          <span>11:47</span>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-base">404</p>
          <p className="note">หน้านี้ไม่มีอยู่ · This page could not be found.</p>
        </div>
        <div className="space-y-2">
          <a className="btn-primary" href="/">
            กลับหน้าแรก · Home
          </a>
          <div className="home-bar" />
        </div>
      </div>
    </main>
  );
}
