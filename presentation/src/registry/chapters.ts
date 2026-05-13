import type { ChapterDef } from "./types";
import ColdopenChapter from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import IntroChapter from "../chapters/02-intro/Intro";
import { narrations as introNarrations } from "../chapters/02-intro/narrations";
import Why25Chapter from "../chapters/03-why-25/Why25";
import { narrations as why25Narrations } from "../chapters/03-why-25/narrations";
import HowtoChapter from "../chapters/04-howto/Howto";
import { narrations as howtoNarrations } from "../chapters/04-howto/narrations";
import TrapsChapter from "../chapters/05-traps/Traps";
import { narrations as trapsNarrations } from "../chapters/05-traps/narrations";
import AdvancedChapter from "../chapters/06-advanced/Advanced";
import { narrations as advancedNarrations } from "../chapters/06-advanced/narrations";
import OutroChapter from "../chapters/07-outro/Outro";
import { narrations as outroNarrations } from "../chapters/07-outro/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "coldopen",
    title: "钩子",
    narrations: coldopenNarrations,
    Component: ColdopenChapter,
  },
  {
    id: "intro",
    title: "介绍",
    narrations: introNarrations,
    Component: IntroChapter,
  },
  {
    id: "why-25",
    title: "为什么是25分钟",
    narrations: why25Narrations,
    Component: Why25Chapter,
  },
  {
    id: "howto",
    title: "怎么开始",
    narrations: howtoNarrations,
    Component: HowtoChapter,
  },
  {
    id: "traps",
    title: "三个坑",
    narrations: trapsNarrations,
    Component: TrapsChapter,
  },
  {
    id: "advanced",
    title: "进阶用法",
    narrations: advancedNarrations,
    Component: AdvancedChapter,
  },
  {
    id: "outro",
    title: "结语",
    narrations: outroNarrations,
    Component: OutroChapter,
  },
];
