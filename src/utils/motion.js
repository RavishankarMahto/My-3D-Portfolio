export const headContainerMotion = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
};

export const headTextMotion = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" }
};

export const headContentMotion = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const profileImageMotion = {
  initial: { opacity: 0, scale: 0.8, rotateY: -15 },
  animate: { opacity: 1, scale: 1, rotateY: 0 },
  transition: { 
    duration: 0.8, 
    ease: "easeOut",
    delay: 0.3
  }
};

export const imageHoverMotion = {
  hover: { 
    scale: 1.05, 
    rotateY: 5,
    transition: { duration: 0.3, ease: "easeInOut" }
  }
};

export const starsBackgroundMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 1, ease: "easeOut" }
};
