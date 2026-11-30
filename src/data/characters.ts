import type { CharacterId } from "./types";

export interface Character {
  id: CharacterId;
  name: string;
  role: string;
  /** 吹き出し・名札の色 */
  color: string;
}

export const CHARACTERS: Record<CharacterId, Character> = {
  mentor: {
    id: "mentor",
    name: "千秋さん",
    role: "みなせM&Aアドバイザリー 先輩アドバイザー",
    color: "#ff8c7c",
  },
  you: {
    id: "you",
    name: "あなた",
    role: "新米M&Aアドバイザー",
    color: "#74b3ff",
  },
  owner: {
    id: "owner",
    name: "川瀬社長",
    role: "金属加工『かわせみ精工』の二代目社長",
    color: "#9fb4cc",
  },
  narrator: {
    id: "narrator",
    name: "",
    role: "",
    color: "#a8b0d0",
  },
};
