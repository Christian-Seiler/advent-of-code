#!/usr/bin/env -S npx tsx

import { stdin as input } from 'node:process'

const readInput = async () => {
  const lines: string[] = []
  for await (const line of input) {
    lines.push(...String(line).trim().split(''))
  }
  return lines
}
const instructions = await readInput()
const waypoints = ['r', 'o', 'y', 'g', 'b', 'v']

let pos = 0

for (let instruction of instructions) {
  let next = waypoints.indexOf(instruction)
  let current = pos % waypoints.length
  if (next > current) {
    pos += (next - current)
  }
  else if (next === current) {
    pos += waypoints.length
  }
  else {
    pos += next + (waypoints.length - current)
  }
}

console.table(pos)