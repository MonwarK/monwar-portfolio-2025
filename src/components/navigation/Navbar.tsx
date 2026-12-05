import { RefObject, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import classNames from "classnames";
import { easeOut, springSoft } from "../animations/motionVariants";

export type SectionRefs = Record<
  "home" | "about" | "skills" | "projects" | "contact",
  RefObject<HTMLDivElement | null>
>;

interface Props {
  refs: SectionRefs;
  activeSection: string;
  onNavigate: (key: keyof SectionRefs) => void;
}

export default function Navbar({ refs, activeSection, onNavigate }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  const navigation = (Object.keys(refs) as (keyof SectionRefs)[]).map(
    (key) => ({ key, name: key[0].toUpperCase() + key.slice(1) })
  );

  const goTo = (key: keyof SectionRefs) => {
    onNavigate(key);
    setIsOpen(false);
  };

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 origin-left z-[60] bg-gradient-to-r from-cyan-400 to-purple-500"
        style={{ scaleX: progress }}
      />

      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: easeOut, delay: 0.2 }}
      >
        <motion.nav
          className={classNames(
            "w-full max-w-6xl rounded-2xl backdrop-blur-md transition-colors duration-500",
            scrolled || isOpen
              ? "bg-blur"
              : "bg-transparent border border-transparent"
          )}
          animate={{ marginTop: scrolled ? 12 : 20 }}
          transition={springSoft}
        >
          <div className="flex justify-between items-center py-3 px-6">
            <button
              onClick={() => goTo("home")}
              className="uppercase font-semibold tracking-[0.2em] text-gray-200 text-sm cursor-pointer"
            >
              Monwar
            </button>

            {/* Desktop */}
            <ul className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => {
                const active = activeSection === item.key;
                return (
                  <li key={item.key}>
                    <button
                      onClick={() => goTo(item.key)}
                      className={classNames(
                        "relative px-4 py-2 text-sm font-medium rounded-full cursor-pointer transition-colors duration-300",
                        active
                          ? "text-white"
                          : "text-gray-500 hover:text-gray-200"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                          transition={springSoft}
                        />
                      )}
                      <span className="relative">{item.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 -mr-2 cursor-pointer text-gray-300"
              onClick={() => setIsOpen((o) => !o)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? "close" : "open"}
                  className="block"
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  {isOpen ? <X /> : <Menu />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          {/* Mobile menu */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="mobile-menu"
                className="lg:hidden overflow-hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: easeOut }}
              >
                <motion.ul
                  className="px-3 pb-4 pt-2"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={{
                    hidden: {
                      transition: { staggerChildren: 0.03, staggerDirection: -1 },
                    },
                    visible: {
                      transition: { staggerChildren: 0.05, delayChildren: 0.05 },
                    },
                  }}
                >
                  {navigation.map((item) => {
                    const active = activeSection === item.key;
                    return (
                      <motion.li
                        key={item.key}
                        variants={{
                          hidden: { opacity: 0, x: -16 },
                          visible: {
                            opacity: 1,
                            x: 0,
                            transition: { duration: 0.4, ease: easeOut },
                          },
                        }}
                      >
                        <button
                          onClick={() => goTo(item.key)}
                          className={classNames(
                            "w-full flex items-center justify-between rounded-xl px-4 py-3.5 text-left font-medium tracking-wide cursor-pointer transition-colors",
                            active
                              ? "text-white bg-white/5"
                              : "text-gray-500 hover:text-gray-200 hover:bg-white/[0.03]"
                          )}
                        >
                          {item.name}
                          {active && (
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          )}
                        </button>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </motion.header>
    </>
  );
}
