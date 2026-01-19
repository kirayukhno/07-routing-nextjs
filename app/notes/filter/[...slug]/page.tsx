import { fetchNotesByTag } from '@/lib/api';
import css from "@/components/NoteList/NoteList.module.css";
import styles from "./page.module.css";
import Link from 'next/link';

type Props = {
    params: Promise<{ slug: string[] }>;
};

export default async function FilterNotesPage({ params }: Props) {
    const { slug } = await params;
    const tag = slug[0] === 'all' ? undefined : slug[0];

    const data = await fetchNotesByTag(tag);

    return (
        <section className={styles.container}>
            <h1 className={styles.title}>{tag ? `By tag: ${tag}` : 'All notes'}</h1>
            {data.notes.map((note) => (
                <li className={`${css.listItem} ${styles.item}`} key={note.id}>
                    <h2 className={css.title}>{note.title}</h2>
                    <p className={css.content}>{note.content}</p>
                    <div className={css.footer}>
                        <span className={css.tag}>{note.tag}</span>
                        <Link className={css.link} href={`/notes/${note.id}`}>View details</Link>
                    </div>
                </li>
            ))}
        </section>
    );
}
