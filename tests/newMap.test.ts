import { promises as fs } from 'fs'
import os from 'os'
import path from 'path'
import Jimp from 'jimp'
import paint from '../src/paint'
import { parseFile } from '../src/tilemap'
import type { ImagesGetter } from '../src/images'

describe('rendering a newly added map', () => {
  let directory: string
  let images: ImagesGetter

  beforeAll(async () => {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'wesnoth-map-diff-'))
    const tile = new Jimp(72, 72, 0xff0000ff)
    const transparent = new Jimp(72, 72, 0x00000000)
    images = { getTile: () => tile, focus: transparent, flag: transparent }
    await fs.writeFile(path.join(directory, 'old.map'), '')
    await fs.writeFile(path.join(directory, 'new.map'), 'Gg, Gg\nGg, Gg\n')
  })

  afterAll(async () => {
    if (directory) {
      await fs.rm(directory, { recursive: true, force: true })
    }
  })

  it('renders an empty old file as a blank left side and the new map on the right', async () => {
    const oldPath = path.join(directory, 'old.map')
    const newPath = path.join(directory, 'new.map')
    const outputPath = path.join(directory, 'new.png')
    await paint(await parseFile(oldPath), await parseFile(newPath), outputPath, images)

    const output = await Jimp.read(outputPath)
    expect([output.bitmap.width, output.bitmap.height]).toEqual([484, 224])
    expect(output.getPixelColor(80, 100)).toBe(0x000000ff)
    expect(output.getPixelColor(358, 100)).toBe(0xff0000ff)
    expect(output.getPixelColor(412, 100)).toBe(0xff0000ff)
  })

  it('continues to render both sides of an existing map comparison', async () => {
    const map = await parseFile(path.join(directory, 'new.map'))
    const changedMap = await parseFile(path.join(directory, 'new.map'))
    changedMap[0][0].baseCode = 'Ww'
    const outputPath = path.join(directory, 'existing.png')

    await paint(map, changedMap, outputPath, images)

    const output = await Jimp.read(outputPath)
    expect([output.bitmap.width, output.bitmap.height]).toEqual([484, 260])
    expect(output.getPixelColor(80, 100)).toBe(0xff0000ff)
    expect(output.getPixelColor(358, 100)).toBe(0xff0000ff)
  })

  it('rejects empty new maps and missing files', async () => {
    await expect(paint([], [], path.join(directory, 'empty.png'), images)).rejects.toThrow('new map must not be empty')
    await expect(parseFile(path.join(directory, 'missing.map'))).rejects.toMatchObject({ code: 'ENOENT' })
  })

  it('propagates output write errors', async () => {
    const map = await parseFile(path.join(directory, 'new.map'))
    const outputPath = path.join(directory, 'directory.png')
    await fs.mkdir(outputPath)
    await expect(paint([], map, outputPath, images)).rejects.toThrow()
  })
})
