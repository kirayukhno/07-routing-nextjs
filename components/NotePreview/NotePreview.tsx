import css from "./NotePreview.module.css";

type Props = {
  note: {
    title: string;
    content: string;
    tag?: string;
    createdAt?: string;
  };
};

export default function NotePreview({ note }: Props) {
  return (
    <div>
      <div className={css.header}>
        <h2>{note.title}</h2>
        {note.tag && <span className={css.tag}>{note.tag}</span>}
      </div>

      <p className={css.content}>{note.content}</p>

      {note.createdAt && (
        <div className={css.date}>
          {new Date(note.createdAt).toLocaleDateString()}
        </div>
      )}
    </div>
  );
}
