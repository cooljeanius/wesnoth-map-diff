import type { WmlParsed } from './parser'

const rootByTagName = (parsed: WmlParsed) => {
  return parsed.reduce((acc, [tagName, tagAttrs]) => {
    if (!Object.prototype.hasOwnProperty.call(acc, tagName)) {
      Object.defineProperty(acc, tagName, {
        value: [],
        writable: true,
        enumerable: true,
        configurable: true,
      })
    }

    acc[tagName].push(tagAttrs)
    return acc
  }, {} as { [tagName: string]: Array<{ [attributeName: string]: { translatable: boolean, value: string } }> })
}

export default rootByTagName
