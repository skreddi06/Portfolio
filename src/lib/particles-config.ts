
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
                mode: "grab",
            },
            resize: true,
        },
        modes: {
            grab: {
                distance: 140,
                links: {
                    opacity: 1,
                },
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
                area: 800,
            },
            value: 80, // Number of nodes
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
