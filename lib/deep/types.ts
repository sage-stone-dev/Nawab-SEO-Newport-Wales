export type Sec = { h: string; p: string[]; list?: string[] };
export type FaqItem = { q: string; a: string };
export type Step = { t: string; d: string };

export type ServiceDeep = { sections: Sec[]; faqs: FaqItem[]; steps: Step[] };
export type IndustryDeep = { sections: Sec[]; faqs: FaqItem[]; checklist: string[] };
export type AreaDeep = { sections: Sec[]; faqs: FaqItem[]; help: string[] };
