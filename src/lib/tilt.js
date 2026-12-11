const TILTS = ['-rotate-[0.8deg]', 'rotate-[0.6deg]', '-rotate-[0.4deg]', 'rotate-[0.9deg]']

/** Every hand-placed card gets the same gentle, alternating tilt and straightens and lifts on hover. */
export const tilt = (index) =>
  `${TILTS[index % TILTS.length]} transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0`
