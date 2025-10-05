export default function DevelopersPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold">API & SDK</h1>
      <p className="mt-3 text-gray-600">Programmatic access to TTS, STT, cloning, and jobs.</p>
      <div className="mt-8 grid gap-6">
        <div className="border rounded p-4">
          <h2 className="font-semibold">REST Example (curl)</h2>
          <pre className="mt-2 bg-gray-50 p-3 rounded text-xs overflow-auto">{`curl -X POST https://api.example.com/v1/tts \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{"text":"Hello world","voiceId":"demo","language":"en"}' \
  --output out.wav`}</pre>
        </div>
        <div className="border rounded p-4">
          <h2 className="font-semibold">JavaScript SDK</h2>
          <pre className="mt-2 bg-gray-50 p-3 rounded text-xs overflow-auto">{`import { AudioAI } from '@audioai/sdk-js';

const client = new AudioAI({ apiKey: process.env.AUDIOAI_API_KEY });
const audio = await client.tts.synthesize({ text: 'Hello', voiceId: 'demo' });`}</pre>
        </div>
      </div>
    </section>
  );
}
