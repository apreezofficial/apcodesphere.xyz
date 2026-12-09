type Edge = 'top' | 'bottom' | 'left' | 'right';

type Hint = { id: string; edge: Edge; top?: string; text: string };

/** Hover the screen edges to read short notes. Hidden on touch screens, which can't hover. */
const hints: Hint[] = [
  { id: 'top', edge: 'top', text: 'This site can be messy as sh*t, and you still visit.' },
  { id: 'left-1', edge: 'left', top: '24%', text: 'Fun fact: I love building softwares.' },
  { id: 'left-2', edge: 'left', top: '44%', text: 'Imagine getting paid for what you love, on the ordinary.' },
  { id: 'right-1', edge: 'right', top: '20%', text: 'Do you know? Proforms was built because I almost lost a gig for not having a backend for my form.' },
  { id: 'right-2', edge: 'right', top: '48%', text: 'Do you know? I went from a mobile phone to a workspace worth 3M+ within a year.' },
  { id: 'bottom', edge: 'bottom', text: "Do you know? I hate events and hackathons. I only go for the pictures. I love connecting with everyone possible, even if it's just for a picture." },
];

export default function EdgeHints() {
  return (
    <>
      {hints.map((h) => (
        <div
          key={h.id}
          className={`edge-spot edge-${h.edge}`}
          style={h.top ? { top: h.top } : undefined}
          tabIndex={0}
          role="note"
        >
          <span className="edge-tip">{h.text}</span>
        </div>
      ))}
    </>
  );
}
