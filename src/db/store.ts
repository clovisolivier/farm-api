export type Cow = {
  id: string
  name: string
}

export type Barn = {
  id: string
  name: string
  cows: Cow[]
}

export type Farm = {
  id: string
  name: string
  barns: Barn[]
}

const g = globalThis as unknown as {
  farms?: Farm[]
}

g.farms ??= []

export const farms = g.farms