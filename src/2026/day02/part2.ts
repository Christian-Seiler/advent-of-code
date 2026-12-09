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

let instrs = instructions.reduce((prev: { [key: string]: number }, curr): { [key: string]: number } => {
  if (prev[curr] === undefined) {
    prev[curr] = 1
  }
  else {
    prev[curr] += 1
  }
  return prev
}, {})

do {
  let current = pos % waypoints.length
  let next = -1
  let nextInst = ''

  for (let inst of waypoints) {
    if (instrs[inst] == undefined || instrs[inst] <= 0) {
      continue
    }

    let nextIdx = waypoints.indexOf(inst)
    if (current == nextIdx) {
      next = waypoints.length
      nextInst = inst
    }
    else if (current < nextIdx) {
      let diff = (nextIdx + current) % waypoints.length
      if (diff > next) {
        next = diff
        nextInst = inst
      }
    }
    else if (current > nextIdx) {
      let diff = nextIdx + waypoints.length - current
      if (diff > next) {
        next = diff
        nextInst = inst
      }
    }
  }

  pos += next
  instrs[nextInst] -= 1
}
while (Object.values(instrs).reduce((a, b) => a + b) > 0)

console.table(pos)