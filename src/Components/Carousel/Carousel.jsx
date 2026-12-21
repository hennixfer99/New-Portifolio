"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import Container from "./Styled";

// items: [{ key, img, title, description }]
// labels: { prev, next, goTo(n) } (vêm das traduções)
function Carousel({ items, labels }) {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState([]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return undefined;
        setScrollSnaps(emblaApi.scrollSnapList());
        onSelect();
        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onSelect);

        return () => {
            emblaApi.off("select", onSelect);
            emblaApi.off("reInit", onSelect);
        };
    }, [emblaApi, onSelect]);

    return (
        <Container>
            <div className="stage">
                <button
                    type="button"
                    className="nav prev"
                    onClick={() => emblaApi?.scrollPrev()}
                    aria-label={labels.prev}
                >
                    <span className="arrow left" />
                </button>

                <div className="embla" ref={emblaRef}>
                    <div className="embla__container">
                        {items.map((item) => (
                            <figure className="embla__slide" key={item.key}>
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    sizes="(max-width: 860px) 90vw, 820px"
                                    draggable={false}
                                />
                                <figcaption>
                                    <h2>{item.title}</h2>
                                    <p>{item.description}</p>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </div>

                <button
                    type="button"
                    className="nav next"
                    onClick={() => emblaApi?.scrollNext()}
                    aria-label={labels.next}
                >
                    <span className="arrow right" />
                </button>
            </div>

            <div className="dots">
                {scrollSnaps.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        className={index === selectedIndex ? "dot is-selected" : "dot"}
                        onClick={() => emblaApi?.scrollTo(index)}
                        aria-label={labels.goTo(index + 1)}
                        aria-current={index === selectedIndex}
                    />
                ))}
            </div>
        </Container>
    );
}

export default Carousel;
