export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border rounded p-4">
          <div className="text-sm text-gray-500">Credits</div>
          <div className="text-2xl font-semibold">10,000</div>
        </div>
        <div className="border rounded p-4">
          <div className="text-sm text-gray-500">Recent jobs</div>
          <ul className="text-sm text-gray-600 list-disc ml-5 mt-2">
            <li>TTS: Announcement.mp3</li>
            <li>STT: Meeting.wav</li>
          </ul>
        </div>
        <div className="border rounded p-4">
          <div className="text-sm text-gray-500">Team</div>
          <div className="text-sm">1 seat (Free)</div>
        </div>
      </div>
    </section>
  );
}
