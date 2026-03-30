import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All Views');

  const filters = ['All Views', 'Coastlines', 'Mist-covered Peaks', 'Ancient Kingdoms', 'Wild Encounters'];

  const galleryItems = [
    { id: 1, title: 'Ella', category: 'Mist-covered Peaks', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCr2d8pkwdqCrlHxNnf21gfGEWdCofyzojDEr12ux5t3o2A7EaN3pVoHKoc1KLfSQ_EaPxroFId8Z2Y0v8kHq9A5tYVOjfXAN0a28-Url_o-KlQr98_sZJNeVNPMaiNOXNiKENI8xmvEWDiJcI6um-6i6l9oS-h8GFM3id0x3xD96zSksKKvQev2uspKy_FngszdQQLHt04JxB5XDHjedcUSsO4FgT18kLV9zPOtHXTw67FBC0LkW3VYfVvcayckcN8BhHILj8eh6w', span: 'md:col-span-8 md:row-span-3' },
    { id: 2, title: 'Sigiriya', category: 'Ancient Kingdoms', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgw9qj_50OE_rRd3ndWhCJQHoyJc3vtSERNDAW2G5RGoLwPMhdI69A2X9h7uysb61wYRv5cU1fNbPVna29N6YkBrJrUUagNF_XjQulxjEZpLQQcZor_sYb2ktZw82VRTCKBuSvtUJvpZpiMUf9su7XqeK0mQ7fqaZfUYL62cB8AniK50fph3RqYHaJwTPaLpGP81BiQ6zpnZ3FL4aoHDEN4lwsgX941QDDWbFMpTfA_fZh2-FaCwe4dWYUUKyGPtsJUG6P_PEq2Mk', span: 'md:col-span-4 md:row-span-2' },
    { id: 3, title: 'Galle', category: 'Coastlines', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6RZ4q2B2FfwIa13SfSffZV_piMKwF2PTkagYpo5pTBNpyFL5pGbisYpr4MNkDae_P2ydVJck3bMCEAdhkdG6xnaQuac6ou6hM-OtVkgfkcI8cfu03I0YF3r1QxEmmAQTl8iDNAC9neJM23VWFH5FQRYUmIqjkMJzPf3Zl6la2bUEXOI4lhhiGBA__0JyxzFiLWdoHmBA8Ei27Bcxw1t3BEaV_cYqMLunKp4hEY9MyHbC596idQQBz4ml64AyOkw96TBJU3YC3Sy4', span: 'md:col-span-4 md:row-span-3' },
    { id: 4, title: 'Kandy', category: 'Ancient Kingdoms', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpnLoinrziRq2NKlEXjhTO4sDMrhSHlIpE_qT2nZz6IUyU929cB5IGvm_whi1QvSnZl46emNHJIQ6nogLPTvyjMcQ-w1ntFNOqtR871ixhoB4zdsNWBL1XX7KcWIioc16UfjSIZyKIelnu8WVYrfH8fyoTv2Wd-qRvqrawDhePlXOiT4_AGV7nHNQAUQrmkINIIc1EsqV2ppLggi46cvDlUTDdUZ3HF3iXBibVHi9cdrCTNT-ARUa3s4LVcbRCSQoeTFbDlRQjNuw', span: 'md:col-span-4 md:row-span-2' },
    { id: 5, title: 'Yala Wilds', category: 'Wild Encounters', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6evORf7yt7lxgdkJUkKdWlG0vESPYjGxdCIPJ1VXxgAeApWvddHRmph3H-Bl4GywQB4y27wLlgMxH1WPzuzU7wLBk_xdBlpGIYp2UQ_2IPR3t8RAVLy0RqXyVqSIOT_--J7fGs98RXrM9a9U1xa8qO0X8MYOwCpktJU6zzEAdzRXI6duu8eck7Ws1s2zq5yq9QiPKoXl_eN2ZHDnybDBeiuQJsLafQ3l9s7rm-f5jLEarChkGAFzQtvt-aOhiqZTUsn432gtb3v0', span: 'md:col-span-4 md:row-span-2' },
  ];

  const ashenCollection = [
    { title: 'The Shore Keeper', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChZs0lxCRWOFuD2AkuB4FWD-_DHIEVSYm7vz5E4tt7tvdgmzKWVmqRpAjByC9o1wamJmqCiw3b3MLUrJxY6SqieC1wbR5EQl7lMJ4GRr2zq_YC72XyR4y3U2tDk5c3dFfC1f32qYRtDpIvkmW9na1C5DRZNuSDU-N8YmdkyB1n0qoonXgcdCGz_1sjWffTWswhRUlLuzxzCe05Y4KWJsgLkJgSTDdoSvBEioT0jRlo0rYDI9Oqh7MJb491KW3CoUzY1myd6_xLHmA' },
    { title: 'Echoes of Kings', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH8H3IMgDEPpxkFFIhBns4nfPldem6v--3sZDKUC9oAi8dt5tRfgMmomPGXGElHcK6zHU2niTDfCC2VP6MN74PhF0bepm7lWcBwajxtl1Arc0V5JqQeY6nrkNnlwL2wuk2e_nL_6agYqHEd5LhmcTLRWdp2ZysO2eSZkjM8jA2k32nD4u1hFJx1cQtBxCdBmGAclzdpUCanBFnYmVBodfTrlt4nsx5L67A92n7KvahicKpCFYnlk0xyDxYkge3KuzzLmXOWhotQ5Q' },
    { title: 'Path to the Clouds', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAE2v9hgr6OF5K_4KzVLmbXKOspzoj_qWUacn2VvKOyhTe9dmyrgcKYfTIeMEy9zDVmYTbabQX7Qlu4IslHo7jVUBeG6a8nNLuiPe9Mhzgl6LNN2WL2yT_x5N9o7jMOIIU0UnQMzvadbdYUOpUPeYDST3IpYsy0czHBg0XGkCkq1qZanO8leVVxBxU1hNSK4JzZNWjfoKeFUuJ5WJ36WnRsBJHCk96Z0R-_mdNEGC8d0aIXrUkP2aUV0r1WDXs6FA-k5PxtW4u2XL4' },
  ];

  const filteredItems = activeFilter === 'All Views' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[870px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC86CbNghR2SJuWOXxBg6DQQ8AvpVmGbkn-JRoowb1TfrDQzopdMbBYJ0GbFXdZpJBGq-3RSye6_3RBandYD7oPM3ocNueBxb2cYJ9_JGSWlvqtC7dvwBUN2iOIZd6_BoWeqTM2jptZMy5t8fia6dPsTU-Bf86zJvfId9hCMu8Ly29wAI4qc2RXk35Zn1KNXQwYBb3hHztaRzZ52JIynJbuWCyFlW0ahWB7yZsIrjZOU7c9yB3IO_Q-jdgys2aR-kn7y4NKGMRj3xs" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent"></div>
        </div>
        <div className="relative z-10 px-8 md:px-24 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-headline text-5xl md:text-7xl text-white leading-tight -tracking-[0.02em] mb-6">
              The Soul of Ceylon <br/>through the Lens
            </h1>
            <p className="font-body text-xl text-white/90 max-w-2xl leading-relaxed">
              A visual odyssey across the emerald isle. From the salt-kissed shores of the south to the mist-veiled peaks of the central highlands, discover the raw elegance of an island untouched by time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-8 py-2 rounded-full font-label text-sm font-bold tracking-widest uppercase transition-all",
                  activeFilter === filter 
                    ? "bg-primary text-on-primary" 
                    : "bg-surface-container-low text-on-surface-variant hover:bg-primary-fixed"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="px-8 py-16 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[200px]">
            {filteredItems.map((item) => (
              <motion.div 
                layout
                key={item.id}
                className={cn("group relative overflow-hidden rounded-xl shadow-sm", item.span)}
              >
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src={item.img} 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="font-label text-tertiary-fixed text-xs tracking-widest uppercase mb-2">{item.category}</span>
                  <h3 className="font-headline text-3xl text-white mb-4">{item.title}</h3>
                  <a className="flex items-center gap-2 text-white font-label font-bold uppercase text-sm group/link" href="#">
                    View Tours <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ashen Collection */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <span className="font-label text-on-tertiary-container tracking-[0.2em] font-bold uppercase text-sm block mb-4">Limited Series</span>
              <h2 className="font-headline text-4xl md:text-5xl text-primary leading-tight">The Ashen Collection</h2>
              <p className="mt-6 text-on-surface-variant leading-relaxed">
                A curation of monochromatic narratives exploring the raw, unfiltered essence of our heritage. These frames capture the stillness of the wild and the weathered hands of the island's keepers.
              </p>
            </div>
            <button className="font-label border-b-2 border-primary text-primary font-bold uppercase text-sm pb-1 hover:text-primary-container hover:border-primary-container transition-all">Explore Full Collection</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {ashenCollection.map((item, i) => (
              <div key={item.title} className={cn("space-y-6", i === 1 && "mt-12")}>
                <div className="overflow-hidden rounded-lg grayscale hover:grayscale-0 transition-all duration-700">
                  <img className="w-full aspect-[4/5] object-cover" src={item.img} referrerPolicy="no-referrer" />
                </div>
                <h4 className="font-headline text-xl text-primary">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary overflow-hidden relative">
        <div className="absolute -right-20 -bottom-20 w-96 h-96 border-[40px] border-primary-container/30 rounded-full"></div>
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <h2 className="font-headline text-4xl md:text-6xl text-white mb-8">Start Your Own Journey</h2>
          <p className="text-primary-fixed-dim text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Visuals are only the beginning. Let us craft a sensory experience tailored to your rhythm.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="inline-block bg-secondary-container text-on-secondary-container px-10 py-4 rounded-lg font-label font-extrabold uppercase tracking-widest text-sm hover:scale-105 transition-all">
              Plan Your Journey
            </button>
            <button className="inline-block border border-primary-fixed text-primary-fixed px-10 py-4 rounded-lg font-label font-extrabold uppercase tracking-widest text-sm hover:bg-primary-fixed hover:text-primary transition-all">
              Contact a Guide
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
