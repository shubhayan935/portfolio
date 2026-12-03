import katex from "katex"

export default function M({ children, display = false }: { children: string; display?: boolean }) {
  const html = katex.renderToString(children, { throwOnError: false, displayMode: display })
  if (display) {
    return <div className="my-5 overflow-x-auto py-1 text-center text-white/90" dangerouslySetInnerHTML={{ __html: html }} />
  }
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
