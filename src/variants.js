
export const fadeIn = (direction) => {
  return {
    hidden: {
      y: direction === 'up' ? 80 : direction === 'down' ? -80 : 0,
      opacity: 0,
      x: direction === 'left' ? 80 : direction === 'right' ? -80 : 0,
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: 0.8, // Adjusted for a fast but smooth animation
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };
};

// To trigger it on page load

// const YourComponent = () => {
//   const animationProps = fadeIn('up'); // Change 'up' to desired direction

//   return (
//     <motion.div
//       initial="hidden"
//       animate="show"
//       variants={animationProps}
//     >
//       {/* Your content here */}
//     </motion.div>
//   );
// };
