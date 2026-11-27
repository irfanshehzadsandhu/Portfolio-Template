import { motion } from 'framer-motion';
import { styles } from '../styles';
import { socials } from '../constants';
import { irfan, snapdebt } from '../assets';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const Eyebrow = ({ size = 'sm' }) => (
  <div className={`flex items-center gap-3 ${size === 'lg' ? 'mb-6' : 'mb-4'}`}>
    <span className="block h-px w-8 bg-accent" />
    <p
      className={`font-sans font-semibold uppercase text-accent ${
        size === 'lg'
          ? 'text-[0.85rem] tracking-[0.22em]'
          : 'text-[0.65rem] tracking-[0.16em] xs:text-[0.72rem] xs:tracking-[0.18em] sm:text-[0.78rem]'
      }`}
    >
      AI-Native Software Engineer
    </p>
  </div>
);

const secondaryBtn =
  'inline-flex items-center justify-center rounded-md border border-ink/15 px-4 py-3 font-sans text-[0.9rem] font-semibold text-ink hover:border-accent hover:text-accent transition-colors sm:px-6 sm:py-3.5 sm:text-[0.95rem]';

const CTAGroup = ({ className = '', stack = false }) => (
  <div
    className={
      stack
        ? `flex w-full max-w-[17.5rem] flex-col gap-2.5 xs:max-w-[19rem] sm:max-w-[22rem] ${className}`
        : `flex flex-wrap items-center gap-3 ${className}`
    }
  >
    <a
      href="#projects"
      className={`inline-flex items-center justify-center rounded-md bg-accent px-5 py-3
        font-sans text-[0.9rem] font-semibold text-cream
        hover:bg-accentSoft transition-colors sm:px-7 sm:py-3.5 sm:text-[0.95rem]
        ${stack ? 'w-full' : ''}`}
    >
      See my work
    </a>

    {stack ? (
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={socials.resume}
          target="_blank"
          rel="noopener noreferrer"
          className={`${secondaryBtn} w-full`}
        >
          Resume
        </a>
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={`${secondaryBtn} w-full`}
        >
          LinkedIn
        </a>
      </div>
    ) : (
      <>
        <a
          href={socials.resume}
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryBtn}
        >
          Resume
        </a>
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryBtn}
        >
          LinkedIn
        </a>
      </>
    )}
  </div>
);

const scrollToAbout = (event) => {
  event.preventDefault();
  const target = document.getElementById('about');
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.history.pushState(null, '', '#about');
};

const ScrollCue = ({ className = '', light = false }) => (
  <motion.a
    href="#about"
    onClick={scrollToAbout}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
    aria-label="Scroll to about"
    className={`flex flex-col items-center gap-2 ${className}`}
  >
    <span
      className={`hidden text-[0.65rem] uppercase tracking-[0.2em] sm:inline ${
        light ? 'text-cream/55' : 'text-soft'
      }`}
    >
      Scroll
    </span>
    <span
      className={`hidden h-8 w-px bg-gradient-to-b to-transparent sm:block ${
        light ? 'from-cream/50' : 'from-muted'
      }`}
    />
  </motion.a>
);

const Hero = () => {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-paper">
      {/* Desktop diagonal */}
      <div className="absolute inset-0 z-0 hidden bg-hero lg:block" aria-hidden="true" />

      {/*
        Phone + tablet: flat paper so the portrait fade can match exactly.
        (A cream→paper gradient was reading as a hard vertical seam.)
      */}
      <div className="absolute inset-0 z-0 bg-paper lg:hidden" aria-hidden="true">
        <div
          className="absolute -top-[20%] left-[-14%] h-[60%] w-[80%] rounded-full
            bg-[radial-gradient(circle,rgba(15,92,92,0.05)_0%,transparent_70%)]"
        />
      </div>

      <div
        className="absolute inset-0 z-[1] pointer-events-none hero-elegant-mask hidden lg:block"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-paper to-[#E7E4DC]" />
        <div
          className="absolute -top-[25%] left-[-15%] w-[75%] h-[75%] rounded-full
            bg-[radial-gradient(circle,rgba(15,92,92,0.11)_0%,transparent_68%)]"
        />
        <div className="absolute inset-0 opacity-[0.28] mix-blend-multiply hero-grain" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -8 }}
        animate={{ opacity: 1, y: 0, rotate: -6 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="absolute z-[5] pointer-events-none hidden lg:block
          right-[-4%] xl:right-[6%] top-[12%] w-[50vw] xl:w-[46vw] max-w-[760px]"
        aria-hidden="true"
      >
        <div className="relative">
          <img
            src={snapdebt}
            alt=""
            className="h-auto w-full rounded-lg opacity-[0.38]
              shadow-[0_40px_80px_rgba(0,0,0,0.45)]
              [mask-image:linear-gradient(160deg,#000_35%,transparent_92%)]"
          />
          <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-night via-transparent to-transparent opacity-50" />
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="absolute bottom-[-4%] left-[-2%] z-[2] hidden select-none pointer-events-none
          font-display text-[28vw] font-semibold leading-none tracking-tight text-ink/[0.035] lg:block"
        aria-hidden="true"
      >
        IS
      </motion.p>

      {/*
        Phone + tablet: left half of portrait on the right, copy on the left.
      */}
      <div className="relative z-20 h-full lg:hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-[52%] overflow-hidden
            sm:w-[48%] md:w-[46%]"
        >
          <img
            src={irfan}
            alt="Irfan Shahzad"
            className="absolute bottom-0 left-full h-[90%] w-auto max-w-none -translate-x-1/2
              object-contain object-bottom sm:h-[93%] md:h-[95%]"
          />
        </motion.div>

        <div
          className={`${styles.paddingX} relative z-30 flex h-full w-[58%] flex-col justify-center
            py-24 pr-3 sm:w-[54%] sm:pr-5 md:w-[52%] md:pr-6`}
        >
          <motion.div
            custom={0.05}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="pt-8 sm:pt-0"
          >
            <Eyebrow />
          </motion.div>

          <motion.h1
            custom={0.12}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-display font-semibold leading-[0.9] tracking-[-0.03em] text-ink"
          >
            <span className="block text-[2.35rem] xs:text-[2.85rem] sm:text-[3.5rem] md:text-[3.9rem]">
              Irfan
            </span>
            <span className="block text-[2.35rem] xs:text-[2.85rem] sm:text-[3.5rem] md:text-[3.9rem]">
              Shahzad
            </span>
          </motion.h1>

          <motion.p
            custom={0.24}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-3.5 max-w-[16.5rem] font-sans text-[0.88rem] leading-relaxed text-muted
              xs:mt-4 xs:max-w-[18rem] xs:text-[0.95rem] sm:mt-5 sm:max-w-[21rem] sm:text-[1.05rem]"
          >
            I build and ship production-ready software across SaaS, fintech, and
            AI — 10+ years turning complex ideas into reliable products.
          </motion.p>

          <motion.div
            custom={0.36}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-5 sm:mt-7 md:mt-8"
          >
            <CTAGroup stack />
          </motion.div>
        </div>

        {/* Scroll cue hidden on cellphones; visible from sm up */}
        <div className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 sm:block">
          <ScrollCue />
        </div>
      </div>

      {/* Desktop */}
      <div className="absolute inset-0 z-20 hidden lg:block">
        <div
          className={`${styles.paddingX} mx-auto flex h-full max-w-7xl items-center`}
        >
          <div className="max-w-[36rem] pt-6">
            <motion.div custom={0.05} variants={fadeUp} initial="hidden" animate="show">
              <Eyebrow size="lg" />
            </motion.div>

            <motion.h1
              custom={0.14}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="font-display text-[5.75rem] font-semibold leading-[0.92] tracking-[-0.03em] text-ink"
            >
              <span className="block">Irfan</span>
              <span className="block">Shahzad</span>
            </motion.h1>

            <motion.p
              custom={0.28}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-7 max-w-[28rem] font-sans text-[1.2rem] leading-relaxed text-muted"
            >
              I build and ship production-ready software across SaaS, fintech,
              and AI. With 10+ years of engineering experience, I combine
              full-stack expertise, system design, and AI-native development
              workflows to turn complex ideas into reliable products.
            </motion.p>

            <motion.div
              custom={0.4}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-10"
            >
              <CTAGroup className="gap-4" />
            </motion.div>
          </div>
        </div>

        <motion.img
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
          className="absolute bottom-0 z-10 ml-[72vw] h-[82vh] w-auto
            object-contain object-bottom xl:ml-[74vw] 2xl:ml-[78vw]"
          src={irfan}
          alt=""
        />

        <div className="absolute bottom-7 left-1/2 z-30 -translate-x-1/2">
          <ScrollCue />
        </div>
      </div>
    </section>
  );
};

export default Hero;
