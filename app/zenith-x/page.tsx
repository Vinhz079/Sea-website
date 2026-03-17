import HeadphoneScroll from '@/components/HeadphoneScroll';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Zenith X | Infinite Sound',
    description: 'Experience audio like never before with the new Zenith X headphones.',
};

export default function ZenithPage() {
    return (
        <main className="bg-[#050505] min-h-screen text-white">
            <HeadphoneScroll />

            {/* Footer / Specs Section can go here */}
            <section className="py-24 px-6 border-t border-white/10 bg-[#050505]">
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                    <div>
                        <h3 className="text-white/40 uppercase tracking-widest text-sm mb-4">Frequency</h3>
                        <p className="text-3xl font-light">4Hz - 40kHz</p>
                    </div>
                    <div>
                        <h3 className="text-white/40 uppercase tracking-widest text-sm mb-4">Battery</h3>
                        <p className="text-3xl font-light">60 Hours</p>
                    </div>
                    <div>
                        <h3 className="text-white/40 uppercase tracking-widest text-sm mb-4">Connectivity</h3>
                        <p className="text-3xl font-light">BT 5.3 + Lossless</p>
                    </div>
                </div>
            </section>
        </main>
    );
}
