export const NODE_TYPES = ['text', 'list', 'image'] as const;
export type NodeType = (typeof NODE_TYPES)[number];

export interface TextContent {
  title: string;
  body?: string;
}
export interface ListItem {
  label: string;
  value?: string;
}
export interface ListContent {
  title: string;
  items: ListItem[];
}
export interface ImageContent {
  title: string;
  url: string;
  ratio: number;
}

export type NodeContent = TextContent | ListContent | ImageContent;
