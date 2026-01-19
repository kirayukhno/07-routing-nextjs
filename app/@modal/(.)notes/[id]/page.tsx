'use client';

import { use } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import Modal from '@/components/Modal/Modal';
import NotePreview from '@/components/NotePreview/NotePreview';
import { fetchNoteById } from '@/lib/api';

interface NoteModalProps {
    params: Promise<{ id: string }>;
}

export default function NoteModal({ params }: NoteModalProps) {
    const router = useRouter();
    const { id } = use(params);

    const { data: note, isLoading, error } = useQuery({
        queryKey: ['note', id],
        queryFn: () => fetchNoteById(id),
    });

    if (isLoading) {
        return (
            <Modal onClose={() => router.back()}>
                <p>Loading...</p>
            </Modal>
        );
    }

    if (error || !note) {
        return (
            <Modal onClose={() => router.back()}>
                <p>Failed to load note</p>
            </Modal>
        );
    }

    return (
        <Modal onClose={() => router.back()}>
            <NotePreview note={note} />
        </Modal>
    );
}