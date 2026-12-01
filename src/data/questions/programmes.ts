import type { SeedProgramme } from "./types"
import { modules as commonA } from "./common-a"
import { modules as commonB } from "./common-b"
import { modules as commonC } from "./common-c"
import { modules as aicsA } from "./aics-a"
import { modules as aicsB } from "./aics-b"
import { modules as csdaA } from "./csda-a"
import { modules as csdaB } from "./csda-b"
import { modules as mtechA } from "./mtech-a"
import { modules as mtechB } from "./mtech-b"
import { modules as bbaA } from "./bba-a"
import { modules as bbaB } from "./bba-b"
import { modules as mbaA } from "./mba-a"
import { modules as mbaB } from "./mba-b"

export const programmes: SeedProgramme[] = [
  {
    slug: "all",
    name: "All Programmes",
    category: "common",
    blurb: "For AICS, CSDA, MTech, BBA and MBA",
    modules: [...commonA, ...commonB, ...commonC],
  },
  {
    slug: "aics",
    name: "AICS",
    category: "technical",
    blurb: "BS in Artificial Intelligence & Cyber Security",
    modules: [...aicsA, ...aicsB],
  },
  {
    slug: "csda",
    name: "CSDA",
    category: "technical",
    blurb: "BS in Computer Science & Data Analytics",
    modules: [...csdaA, ...csdaB],
  },
  {
    slug: "mtech",
    name: "MTech",
    category: "technical",
    blurb: "Master of Technology",
    modules: [...mtechA, ...mtechB],
  },
  {
    slug: "bba",
    name: "BBA",
    category: "management",
    blurb: "Bachelor of Business Administration",
    modules: [...bbaA, ...bbaB],
  },
  {
    slug: "mba",
    name: "MBA",
    category: "management",
    blurb: "Master of Business Administration",
    modules: [...mbaA, ...mbaB],
  },
]
