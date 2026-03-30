import { motion } from 'motion/react';
import { Compass, Calendar, Headset, ArrowRight, Quote, ChevronDown } from 'lucide-react';

export default function Home() {
  const destinations = [
    { name: 'Sigiriya', desc: 'The Eighth Wonder of the World', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjT6PWr3hkEDjNX1lvuuzHeeINPLK8pEfKMUcfXE_ScxsJ_1HJF-qaj8WKKkL9Ma-wfHBSQGb-EJds1T2cX4Pu30tRRAYVaLG54HQy2pu6c2cQ3HznE_dDHPQcmymRTWeCqbo83eQa8dQsYCGcnMhPI3i1h0j4pXkzuQn4O_tA9yHz0q5VdRTZEz3cyHJ6ulbBQsf8PmgnIjxbv2Vxs42daDmvA87es4FgWJMsjoHW4r2PekROWXeJvWqZmff1fy1Oleh_uhEskQ4', span: 'lg:col-span-2 lg:row-span-2' },
    { name: 'Ella', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1KZPqwgDVj6ApIziYILOcVAIYjS9hhzqNQvXY8YlGgAVhkPqmdqR4t91lLmAfYFd0utTqoxusbEiml71D6Hdlu0znVl6OI9YFhXprtzZmGT1RkZ_GadCBZhi4zCIiV7pkdveg315nPlFLn4f-J_BTebkj1etfeJKIlcNlR5OEU8oTCHpUD0y75FGv3W7YWX4quedUP3ws5AQEHc3hMmfdVgQZP7dPWI6Z__pbZEwbxYtFBUDhA18tQvGWNcD992uXZ7rhdHkVxwU' },
    { name: 'Galle', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEJgq05C9VnvHV4U9BQBwEup6uVT-PPbEoO4pgNPW4GGNaCFZFpuEFCoAP51jsHTzUMkAhWkr9ARL3RnKE64Hv_p1FFkcMJStz5er0JKu2taD0LPbE4iXEP15CrGG9krzN7CVwUTE2mXVn36YOQz2eR7O0ExgWHNEUH8cQbqzpUHEaOdmEFtBXyCI4BOgj9zK8PZ4qfr821GNaDLrsW0Rx9VqP4CpY4ehtD34Qz38X-20bodGzLrVRVd2cmAknkPOGNiKp8-G7_z4' },
    { name: 'Kandy', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXPUneddonYZG6hYNx5uUiMVJKOxFHTpWNQXb3M_E34Oa0kH03jMdpgCNoejej5D0dyee4uF87FQS7YcjYjRbFEfpKBCQwGGMFOX-s2KgHowT3AI4fnT10GiHvh2UmtBBSCFbqLaaZneXSk5xdTQEOmK5euRu4v_rtNZlLJ5-ysS3moEfcELOwfCjgzZxIRp0XXbEMxwJO4QPHFXIuzvmqCmX0GaSjDfAAH3Tqtrh6xlB07HpB_PdoOSem7K6-8nee193HUIH2AVc' },
    { name: 'Yala Safari', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRT8HDCz4Rf8CxEb6WxRFDQMySw4ZTev0ByGykjzDxIRkdU0r36HEBuo4V_UTw4LVvczePuRZZS_rCnQTE7GESKiexSyotglPgIAWRZaeDB1N94qcPms2EDw9gyYci04csnVbV2q1PL6dhXniZK4A_-nDGbDLaK2jF-Tp7zZYQPZLVgHZMZJYCrEOsfUIDtej26cfAnUgVRJBDLrHhCUrzyPxpnmelzKDuHLhfVHHwn681EAS-X0b65NzXcbmCmL-jfGLw-HrEmnw' },
  ];

  const trails = [
    { title: 'The Cultural Triangle', days: '8 Days', type: 'Heritage', price: '$1,250', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBajyu0JoC7ADXh6nXGwNOBbSvOo6AvxCdw6ZKgK1oitEVJh451kFhkjIpq34ozy98sySLtHcbYINQX0j9mxIM1547hlFT1v7LEllejpiz76zc2A21HN8J1I8WQVf6iGk2fmx3mSw3_i0aNofC9oeR99VyowWjYzZrl6DfHnmNAiLgaWI8fQFNO4qSeXOGXpxYklMKrrBWonccttnxQ-a3kHn0mhBEEt4dVYtuBPjLHDyHU2gDSQBIyMo89zrHeo7bX-MRsYWjrtWU', desc: 'A deep dive into the 2,500-year history of the island, visiting ancient capitals, temples, and UNESCO sites.' },
    { title: 'The Wild Frontier', days: '6 Days', type: 'Adventure', price: '$1,480', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX0ZSqKcwrF3jEPOldjftyZccOltxUgH5kRZpKaMH2hz0yKyMMeFwcESa3KIcJhKlwgYl1jQ-AG2flJyWi6t8dXjtQ12rjiA7k1tdt6TzipRkvxZIdKLn1ramqaTp5MWwGTCLEgPtbVoGZIIO9GYQxxdR2tGipmmk0oqz1a-vfvIBvH1X3vkKG-tv21MpP4__4CMpoVbAQ6DWUr6yQgPTX-iu44fAHz-0kg0xr0PpTNZP7ldb6WpU32AonGmHpnFiJ1aEL22jRGQk', desc: 'Search for the elusive leopard, giant blue whales, and herds of elephants in their natural island habitat.' },
    { title: 'Ceylonese Serenity', days: '10 Days', type: 'Romance', price: '$2,100', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAs7e7ROx3bfYoLsCPigo7e0gKOF47vqv_OGyThR6GYSwiH64E5szuqLioL8AxUaUOTDQU9ymzBO1d4M-G6YpwVs2oJiYiHiP8qAxV0r2y80YGdZd4Eus0WUKzdJYGR6TI5aLPFSlKf6gZva8O9y7AEsXYcfyrTqgLRsPp_mdEQmE1RVLN-PNCZVJ1LVXJ3I0lf0LKkm6zA5VexNw0h3sHtgMpcxJZpVakqXdUMw3e42aicufPKC93jBSWX2VqTJwfbbOcER0Uqbcc', desc: 'A romantic escape through misty highlands and pristine southern beaches, staying at the island\'s most intimate boutiques.' },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 hero-gradient"></div>
          <img 
            alt="Sri Lanka Tea Plantation" 
            className="h-full w-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeGhElu-i5QH4t9nR-5AgtD6fR69FqutaTGga3TuG96Bu9PyLGusZ2VSKXpU1vXebFh5woNjXVDzxEeVueFx6gwDWDRsj3y8XIjMUvY6NfJqrkjBAP8fk2VNuJUHfsoywE6Xfc2niPX6YK9Qp54QvVlpZYb4oWU-AocgANa1PkyXUemLD8JBXzaLeGNJE67aD5bRcs3h7rcW0_pOkTG4XYWfhWcyGMaZFQh16CO9y83-ZKUhoprZA-dH6XAfHT8XZ1cR9qsyIWnTI" 
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 flex h-full items-center justify-center px-6 pt-20 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <h1 className="font-headline text-5xl font-black leading-tight tracking-tight text-on-primary md:text-7xl">
              Discover the Soul <br /> of Sri Lanka
            </h1>
            <p className="mx-auto mt-6 max-w-2xl font-body text-lg text-white/90 md:text-xl">
              Immerse yourself in ancient wonders, wild landscapes, and authentic hospitality with local expertise that goes beyond the guidebook.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button className="bg-primary text-on-primary w-full rounded-lg px-8 py-4 font-label text-base font-bold transition-all hover:scale-105 sm:w-auto">
                Explore Tours
              </button>
              <button className="bg-surface/10 text-white w-full rounded-lg border border-white/30 px-8 py-4 font-label text-base font-bold backdrop-blur-md transition-all hover:bg-surface/20 sm:w-auto">
                Plan Your Journey
              </button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs font-bold uppercase tracking-[0.2em]">Scroll to Explore</span>
          <ChevronDown className="animate-bounce" />
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-surface-container-low py-24 px-6 lg:px-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed-variant">
                <Compass size={24} />
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary">Local Experts</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Our guides are born and raised in Ceylon, offering secrets and stories that you won't find in any brochure.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-fixed text-on-secondary-fixed-variant">
                <Calendar size={24} />
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary">Custom Itineraries</h3>
              <p className="text-on-surface-variant leading-relaxed">
                No two travelers are the same. We tailor every mile of your journey to match your pace and passions.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant">
                <Headset size={24} />
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary">24/7 Concierge</h3>
              <p className="text-on-surface-variant leading-relaxed">
                From the moment you land to your final farewell, we are just a call away for anything you need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="bg-surface py-24 px-6 lg:px-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-label text-sm font-extrabold uppercase tracking-widest text-on-tertiary-container">The Archipelago's Gems</span>
              <h2 className="font-headline mt-2 text-4xl font-black text-primary md:text-5xl">Iconic Destinations</h2>
            </div>
            <a className="group flex items-center gap-2 font-label text-sm font-bold uppercase tracking-widest text-primary" href="#">
              View All Destinations
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 h-[800px]">
            {destinations.map((dest, i) => (
              <motion.div 
                key={dest.name}
                whileHover={{ scale: 1.02 }}
                className={`group relative overflow-hidden asymmetric-card ${dest.span || ''}`}
              >
                <img 
                  alt={dest.name} 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={dest.img} 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                <div className="absolute bottom-8 left-8">
                  <h3 className="font-headline text-3xl font-bold text-white">{dest.name}</h3>
                  {dest.desc && <p className="text-white/80">{dest.desc}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trails Section */}
      <section className="bg-surface-container py-24 px-6 lg:px-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-16 text-center">
            <span className="font-label text-sm font-extrabold uppercase tracking-widest text-on-tertiary-container">Curated Experiences</span>
            <h2 className="font-headline mt-2 text-4xl font-black text-primary md:text-5xl">Signature Trails</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {trails.map((trail) => (
              <div key={trail.title} className="bg-surface-container-lowest editorial-shadow flex flex-col overflow-hidden rounded-xl">
                <div className="h-64 overflow-hidden">
                  <img 
                    alt={trail.title} 
                    className="h-full w-full object-cover transition-transform hover:scale-105 duration-500" 
                    src={trail.img} 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="bg-primary-fixed text-on-primary-fixed-variant rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">{trail.days}</span>
                    <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">{trail.type}</span>
                  </div>
                  <h3 className="font-headline text-2xl font-bold text-primary">{trail.title}</h3>
                  <p className="mt-4 text-on-surface-variant line-clamp-3">{trail.desc}</p>
                  <hr className="my-6 border-outline-variant/30" />
                  <div className="flex items-center justify-between">
                    <span className="font-label text-lg font-black text-primary">{trail.price}<span className="text-sm font-normal text-on-surface-variant">/pp</span></span>
                    <button className="text-primary font-bold hover:underline">Explore Plan</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Section */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-4">
              <img alt="Stilt Fisherman" className="w-full rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4C6yXEYU9ABPCxIwPFOJDnv-WylpRwA1KB_snTSYOBtHBF8te3ItcEbvoMxR4s8j4vb1ZbKDdaDyvi7JZ9StZxlCg384HvP9dv41ahl1raZt-6w3CDss1_Pxw6eVZ8mG9WoqKUgVtcIajyMZKlaG5dp1LylVnAmuVpAanJmDw20eyi-KOnXzFKAXPQsnuFzdMeG6DzVBsoj132XPJC_s79jBOMosbcWuj6OaHZCP39Ttb2dYgHT4exsxgBcd_A8iSwOSooe4-nn8" referrerPolicy="no-referrer" />
              <img alt="Tea Leaves" className="mt-12 w-full rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArJpkhgZf7egheHiwZltv3U1KJtVK3znorSBySF5rx-MDYM2gnlAV_UpUiBeZgs5cPHJHpGDSIY_ml1TjcTIxEe2ScD0Or_z6qN6j4k-IAZz_fJsUOodWvoX5ZumN9feF-pO8M5yD9IIy25UHxGhCbsymnWlcIXbu6AGat85v-UEZ73CGLYV0QsoVHIpbSmboVU_d2D1FcOCReyQoT4I-dK2jr6arkXMeqkSG4UMkNnAzav_ru-lvnyIH-3QaXlARNbnjSHMIkAqs" referrerPolicy="no-referrer" />
              <img alt="Traditional Mask" className="-mt-12 w-full rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMUr9oqLJnHm7-uCAjL2UbXdc8cSOY5JE5CTKgB8hJqPxM6GHekqVD3nJRovrINvLI9Ck2Iqdwta_UYIC4c5kH-J1-fwnw3LycEer5RR_jC8HiCAh_Jz84Ack-Pzzp5zRIPPGvbae1HwSu6PtmRJp6YC2VCDtTVIF-JRsG9g95JS3O5yWNjVMQ8j4fs1Lm_4kRKibO6LDxqijMXKkXEua4LsQ2jRBQ3aEw-oTXOh8x79hhz3DlQ1Ikq-cRpyRVBJS1Vj3h1V2bdAQ" referrerPolicy="no-referrer" />
              <img alt="Train Journey" className="w-full rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHOd7PweOl_qYjIG5QE-zX0FjrfSZc8AvJEgc90oIitCQwdYFEzyAZ73v4Ex0ACRvVoNonc1Vpzt2fRqPhkjOkgi18zfIqJ-OV8X9waZHit1zq8jrjQkC8gTSRHjmITLaWVvCEA6uNhAZw7OL0nO7WUIw3ho0eby0kza4xKqK2XQczjJ7PGLUAs0xS4onIZMKEbjZgAFWCJyqAPvQFS1y-dv8Nz61q-gGFEbonsMy5ok6LXn-DGWTJLw4iLVw5SEh3nKRMMcLYkzo" referrerPolicy="no-referrer" />
            </div>
            <div className="lg:pl-12">
              <span className="font-label text-sm font-extrabold uppercase tracking-widest text-on-tertiary-container">The Editorial View</span>
              <h2 className="font-headline mt-4 text-4xl font-black text-primary md:text-5xl">Moments of Pure Authenticity</h2>
              <p className="mt-8 text-lg leading-relaxed text-on-surface-variant">
                Sri Lanka is not just a destination; it's a feeling. It's the scent of cinnamon in the breeze, the warmth of a stranger's smile, and the silent majesty of an ancient ruin reclaiming the jungle. We don't just show you the sights; we help you feel the soul of our home.
              </p>
              <button className="mt-10 border-b-2 border-primary pb-1 font-label font-bold uppercase tracking-widest text-primary transition-all hover:pr-4">View Full Gallery</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-primary text-on-primary py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Quote className="mx-auto text-tertiary-fixed h-16 w-16 opacity-50" />
          <p className="font-headline mt-8 text-2xl font-medium leading-relaxed md:text-3xl italic">
            "Ashen Trails provided us with more than just a tour—they gave us an intimate look into Sri Lankan culture that we never could have found on our own. Our guide, Ravi, was practically family by the end of the trip. Truly world-class service."
          </p>
          <div className="mt-12 flex flex-col items-center gap-4">
            <img 
              alt="Travelers" 
              className="h-20 w-20 rounded-full border-4 border-primary-container object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkhq7r7bQUuSN0r7VtBfNhy3d8H5r7SokUR_NByU6RskK72oFcUBrJJ_CEbU7ufqiyd27qCZQ4h3eDCjeAEbMxIgR9KqmKjogMbrZ68UYlSKwbd37LwQ_1NBfuibRSlK7tt_CS-GdTWaU-f9srv_2WfrmZ9_da3aFWTrVBau3jSFHx7M3YPBjY7mRaT_YlHsy7HIvOICbmvDwEigBOLq0C4LkkNxNUJACXxeWzYfxvNTL6AebEGHKGkZIRq2O-7zGGYR5-_irho8I" 
              referrerPolicy="no-referrer"
            />
            <div>
              <h4 className="font-headline text-lg font-bold">Julian & Elena Thorne</h4>
              <p className="text-primary-fixed-dim text-sm uppercase tracking-widest">London, United Kingdom</p>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="bg-surface py-24 px-6 lg:px-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="bg-surface-container-low grid grid-cols-1 overflow-hidden rounded-2xl lg:grid-cols-2 editorial-shadow">
            <div className="p-10 lg:p-20">
              <h2 className="font-headline text-4xl font-black text-primary">Start Your Story</h2>
              <p className="mt-4 text-on-surface-variant">Ready to trail through the wonders of Ceylon? Send us an inquiry and our specialists will reach out within 24 hours.</p>
              <form className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-2">
                  <label className="font-label text-xs font-bold uppercase tracking-widest">Your Name</label>
                  <input className="w-full border-none bg-surface-container-lowest p-4 text-sm rounded-lg focus:ring-2 focus:ring-primary/20" type="text" placeholder="Full Name" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label text-xs font-bold uppercase tracking-widest">Email Address</label>
                  <input className="w-full border-none bg-surface-container-lowest p-4 text-sm rounded-lg focus:ring-2 focus:ring-primary/20" type="email" placeholder="email@example.com" />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="font-label text-xs font-bold uppercase tracking-widest">Tell us about your dream trip</label>
                  <textarea className="w-full border-none bg-surface-container-lowest p-4 text-sm rounded-lg focus:ring-2 focus:ring-primary/20" rows={4} placeholder="Destinations, interests, duration..."></textarea>
                </div>
                <button className="bg-primary text-on-primary md:col-span-2 rounded-lg py-4 font-label text-base font-bold transition-all hover:bg-primary/90">Send Inquiry</button>
              </form>
            </div>
            <div className="relative hidden lg:block">
              <img 
                alt="Tropical Villa" 
                className="h-full w-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgtKG2deOBzH-ZIJ_BiqDlrhU-jw_zT96EUou2ud41vuVacJzjjf2s3q0RzqBuvdOeJPDrw8vF22sj7gBTklMynXegQnslnL0PjaiHvP3u9FJVj85dDDu9ugrttTseQoceBWQgwppdGTZ_8iht_lXH2xjbieA6w5vKbEUCEJniM6gR-tUyIRFcSh3AQlnRSTusCNu2zDv-yu44Xn-7g1uxTl113iVGXRnOjtY9vmCyAnFeGyoMNOt50kmCe-dAbAyjmCGwJTj5PHM" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/20"></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
