import RingScroll from '@/components/RingScroll';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'The Azure Promise | Ocean Ring',
    description: 'Forged from the deep. A symbol of your commitment to the ocean.',
};

export default function RingPage() {
    return (
        <main className="bg-black min-h-screen text-white">
            <RingScroll />
        </main>
    );
}
