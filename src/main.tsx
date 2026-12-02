import { createRoot } from "react-dom/client"
import "./index.css"

const hero = document.getElementById("hero-planet")

if (hero) {
  const root = createRoot(hero)

  void import("@/components/ui/asteroid-belt-planet")
    .then(({ default: AsteroidBeltPlanet }) => {
      root.render(
        <AsteroidBeltPlanet
          aria-label="A slowly turning, cratered planet surrounded by an asteroid belt"
          className="hero-planet__scene"
          height="100%"
          interactive={false}
          renderScale={0.8}
          params={{
            background: "#050609",
            ink: "#d7d8de",
            center: [0.72, 0.48],
            size: 0.94,
            rocks: 3200,
            dust: 0.7,
            haze: 0.8,
            speed: 0.24,
            exposure: 0.82,
            grain: 0.35,
            seed: 23,
          }}
        />,
      )
    })
    .catch(() => {
      hero.dataset.planetFallback = "true"
    })
}
