document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrollTrigger, SplitText)

    gsap.from("header", {
        y: -200,
        duration: 1,
        opacity: 0
    })
    gsap.from(".img-container", {
        y: 200,
        opacity: 0,
        duration: 1
    })

    let split = SplitText.create(".left-1 h1", {
        type: "words, chars",
        mask: "chars",

    });

    gsap.from(split.chars, {
        duration: 0.5,
        y: 100,
        stagger: 0.03
    });

    let split1 = SplitText.create(".left-1 p", {
        type: "words, chars",
        mask: "words",

    });

    gsap.from(split1.words, {
        duration: 0.5,
        y: 100,
        stagger: 0.03
    });

    gsap.from(".left-1 button", {
        opacity: 0,
        duration: 1,
        delay: 1
    })


    // second section animation

    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#section2",
            start: "0% 100%",
            end: "60% 50%",
            // markers: true,
            scrub: 1
        }
    })

    tl.to(".strip", {
        xPercent: -50
    })


    let mm = gsap.matchMedia();

    mm.add("(min-width: 800px)", () => {
        let tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: "#section2",
                start: "50% 50%",
                end: "200% 50%",
                pin: true,
                scrub: 2,
                // markers: true
            }
        })

        tl2.from("#card1", {
            y: 300,
            opacity: 0
        }, 'kuchbhi')
        tl2.from("#card2", {
            y: 300,
            opacity: 0
        })
        tl2.from("#card3", {
            y: 300,
            opacity: 0
        }, 'kuchbhi')

    });

    mm.add("(max-width: 799px)", () => {
        let tl2M = gsap.timeline({
            scrollTrigger: {
                trigger: "#section2",
                start: "5% 90%",
                end: "80% 60%",
                scrub: 2,
                // markers: true
            }
        })
        tl2M.from("#card1", {
            x: -800,
            opacity: 0
        })
        tl2M.from("#card2", {
            x: 800,
            opacity: 0
        })
        tl2M.from("#card3", {
            x: -800,
            opacity: 0
        })

    });




});
