import { useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Undo,
  Redo,
  Code2,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
}

export default function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const [sourceMode, setSourceMode] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          target: '_blank',
        },
      }),
    ],
    content: value || '<p></p>',
    editorProps: {
      attributes: {
        class:
          'min-h-[260px] max-h-[520px] overflow-y-auto px-4 py-3 text-sm leading-relaxed text-[#1d1a1c] focus:outline-none [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-4 [&_h2]:mb-1.5 [&_h3]:font-serif [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1 [&_p]:mb-2.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-2.5 [&_blockquote]:border-l-2 [&_blockquote]:border-[#8C431C] [&_blockquote]:pl-3 [&_blockquote]:italic [&_a]:text-[#8C431C] [&_a]:underline',
      },
    },
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;
    if (value !== editor.getHTML()) {
      editor.commands.setContent(value || '<p></p>', { emitUpdate: false });
    }
  }, [value, editor]);

  const setLink = () => {
    if (!editor) return;
    const prev = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Masukkan URL tautan (contoh: https://hiacemedan.com/fleet/hiace-premio-luxury):', prev || 'https://');
    if (url === null) return;
    if (url.trim() === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url.trim() }).run();
  };

  const btnCls = (active = false) =>
    `p-1.5 rounded-lg transition cursor-pointer ${
      active ? 'bg-[#1d1a1c] text-white' : 'text-[#5c5156] hover:bg-black/8 hover:text-[#1d1a1c]'
    }`;

  return (
    <div className="rounded-xl border border-black/15 bg-white overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-1 px-2.5 py-2 border-b border-black/10 bg-[#FAF9F6]">
        <div className="flex flex-wrap items-center gap-0.5">
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
            className={btnCls(editor?.isActive('heading', { level: 2 }))}
            title="Heading 2"
          >
            <Heading2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
            className={btnCls(editor?.isActive('heading', { level: 3 }))}
            title="Heading 3"
          >
            <Heading3 className="w-4 h-4" />
          </button>
          <span className="w-px h-4 bg-black/15 mx-1" />
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => editor?.chain().focus().toggleBold().run()}
            className={btnCls(editor?.isActive('bold'))}
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => editor?.chain().focus().toggleItalic().run()}
            className={btnCls(editor?.isActive('italic'))}
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>
          <span className="w-px h-4 bg-black/15 mx-1" />
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
            className={btnCls(editor?.isActive('bulletList'))}
            title="Bullet List"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
            className={btnCls(editor?.isActive('orderedList'))}
            title="Numbered List"
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
            className={btnCls(editor?.isActive('blockquote'))}
            title="Quote"
          >
            <Quote className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onClick={setLink}
            className={btnCls(editor?.isActive('link'))}
            title="Insert Link"
          >
            <LinkIcon className="w-4 h-4" />
          </button>
          <span className="w-px h-4 bg-black/15 mx-1" />
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => editor?.chain().focus().undo().run()}
            className={btnCls(false)}
            title="Undo"
          >
            <Undo className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => editor?.chain().focus().redo().run()}
            className={btnCls(false)}
            title="Redo"
          >
            <Redo className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSourceMode((s) => !s)}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
            sourceMode
              ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]'
              : 'bg-white text-[#5c5156] border-black/15 hover:text-[#1d1a1c]'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>{sourceMode ? 'Visual Editor' : 'HTML'}</span>
        </button>
      </div>

      {sourceMode ? (
        <textarea
          rows={12}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="<h2>Subjudul</h2><p>Tulis tag HTML langsung di sini...</p>"
          className="w-full p-4 font-mono text-xs bg-[#1d1a1c] text-[#f7d9c6] focus:outline-none"
        />
      ) : (
        <EditorContent editor={editor} />
      )}
    </div>
  );
}
