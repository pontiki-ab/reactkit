import StarterKit from '@tiptap/starter-kit';

const formatting = {
  code: false,
  codeBlock: false,
  heading: false,
  horizontalRule: false,
  strike: false,
  underline: false,
  link: { openOnClick: false },
} as const;

// replyExtensions hold bold, italic, link and the two lists, the tags that both app APIs keep in a reply.
export const replyExtensions = [StarterKit.configure({ ...formatting, blockquote: false })];

// The quote of an email keeps the quotes inside it, because the API keeps blockquote in a reply.
export const quoteExtensions = [StarterKit.configure(formatting)];
