declare const __BUILD_DATE__: string

declare module '*.md' {
  const content: { meta: Record<string, string>; html: string }
  export default content
}
