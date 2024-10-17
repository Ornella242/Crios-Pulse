// Particles.js
import Particles from "react-tsparticles";

const ParticlesBackground = () => {
    const particlesInit = (main) => {
        // vous pouvez ajouter des plugins ici si besoin
    };

    const particlesLoaded = (container) => {
        // fonction appelée lorsque les particules sont chargées
    };

    return (
        <Particles
            id="tsparticles"
            init={particlesInit}
            loaded={particlesLoaded}
            options={{
                fullScreen: { enable: true },
                particles: {
                    number: { value: 100, density: { enable: true, value_area: 800 } },
                    size: { value: 3 },
                    line_linked: { enable: true, distance: 150, color: "#ffffff", opacity: 0.4, width: 1 },
                    move: { enable: true, speed: 3, direction: "none", random: false, straight: false, bounce: false, attract: { enable: false } },
                    opacity: { value: 0.5 },
                    color: { value: "#ffffff" }
                },
                interactivity: {
                    events: {
                        onHover: { enable: true, mode: "repulse" },
                        onClick: { enable: true, mode: "push" },
                    },
                    modes: {
                        grab: { distance: 400, line_linked: { opacity: 1 } },
                        bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
                        repulse: { distance: 200, duration: 1 },
                    }
                },
            }}
        />
    );
};

export default ParticlesBackground;
