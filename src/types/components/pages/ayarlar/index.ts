export type Message = {
  id: number;
  text: string;
};

export type Messages = Record<string, Message>;
