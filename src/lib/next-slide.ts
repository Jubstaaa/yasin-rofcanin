export const nextSlide = (
    scrollLeft: number,
    slideWidth: number,
    count: number
): number => (Math.round(scrollLeft / slideWidth) + 1) % count
