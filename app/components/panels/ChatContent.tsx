const MESSAGES = [
  { name: 'Alice', msg: 'Hey, are you free later?', self: false },
  { name: 'You', msg: 'Sure, what time works?', self: true },
  { name: 'Alice', msg: 'How about 3pm?', self: false },
];

export default function ChatContent() {
  return (
    <div className="flex flex-col gap-2">
      {MESSAGES.map((m, i) => (
        <div key={i} className={`flex gap-2 ${m.self ? 'flex-row-reverse' : ''}`}>
          {!m.self && (
            <div className="w-7 h-7 rounded-full bg-[oklch(0.88_0.03_220)] flex-shrink-0 flex items-center justify-center text-xs font-semibold text-[oklch(0.4_0.05_220)]">
              {m.name[0]}
            </div>
          )}
          <div
            className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${
              m.self
                ? 'bg-[oklch(0.52_0.19_252)] text-white rounded-tr-sm'
                : 'bg-[oklch(0.94_0.006_240)] text-[oklch(0.2_0.015_240)] rounded-tl-sm'
            }`}
          >
            {m.msg}
          </div>
        </div>
      ))}
    </div>
  );
}
