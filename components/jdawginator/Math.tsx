import katex from "katex"

export default function M({ children, display = false }: { children: string; display?: boolean }) {
  const html = katex.renderToString(children, { throwOnError: false, displayMode: display })
  if (display) {
    return <div tabIndex={0} role="group" aria-label="Equation" className="my-5 overflow-x-auto py-1 text-center text-white/90 outline-none focus-visible:ring-1 focus-visible:ring-white/40" dangerouslySetInnerHTML={{ __html: html }} />
  }
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
