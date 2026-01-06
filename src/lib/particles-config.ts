// Detect mobile for responsive particle count
const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

const particlesConfig = {
    autoPlay: true,
    background: {
        color: {
            value: "transparent",
        },
    },
    fullScreen: {
        enable: true,
        zIndex: -1,
    },
    detectRetina: true,
    fpsLimit: 120,
    interactivity: {
        detectsOn: "window",
        events: {
            onClick: {
                enable: true,
                mode: "push",
            },
            onHover: {
                enable: true,
                mode: ["grab", "attract"], // Combined modes for magnetic effect
                parallax: {
                    enable: true,
                    force: 20,
                    smooth: 50,
                },
            },
            resize: { enable: true },
        },
        modes: {
            grab: {
                distance: 180,
                links: {
                    opacity: 0.8,
                    color: "#34d399", // Emerald glow on grab
                },
            },
            attract: {
                distance: 200,
                duration: 0.4,
                easing: "ease-out-quad",
                factor: 3,
                maxSpeed: 50,
                speed: 1,
            },
            push: {
                quantity: 4,
            },
        },
    },
    particles: {
        color: {
            value: "#3b82f6", // Electric Blue nodes
        },
        links: {
            color: "#3b82f6",
            distance: 150,
            enable: true,
            opacity: 0.2, // Subtle connections
            width: 1,
        },
        move: {
            direction: "none",
            enable: true,
            outModes: {
                default: "bounce",
            },
            random: false,
            speed: 1, // Slow movement
            straight: false,
        },
        number: {
            density: {
                enable: true,
                area: isMobile ? 600 : 800,
            },
            value: isMobile ? 30 : 80, // Reduced particles on mobile for performance
        },
        opacity: {
            value: 0.5,
        },
        shape: {
            type: "circle",
        },
        size: {
            value: { min: 1, max: 3 },
        },
    },
};

export default particlesConfig;
