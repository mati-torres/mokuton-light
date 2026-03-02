import './style.css'

// Landing premium orientada a conversion y presencia de marca.
document.querySelector('#app').innerHTML = `
  <header class="site-header" id="inicio">
    <nav class="nav-shell">
      <a href="#inicio" class="brand-mark">Mokuton Light</a>
      <div class="nav-links">
        <a href="#productos">Productos</a>
        <a href="#materiales">Materiales</a>
        <a href="#testimonios">Testimonios</a>
        <a href="#contacto" class="chip-link">Contacto</a>
      </div>
    </nav>
  </header>

  <section class="hero">
    <div class="hero-content fade-in-up">
      <p class="kicker">Estudio de iluminacion artesanal</p>
      <h1>Mokuton Light</h1>
      <p class="hero-copy">Iluminamos tus espacios con la calidez de la madera.</p>
      <p class="hero-subcopy">
        Cada pieza se fabrica a mano, combinando maderas nobles, luz calida y diseno contemporaneo.
      </p>
      <div class="hero-actions">
        <a href="#productos" class="btn btn-primary">Ver Productos</a>
        <a href="#contacto" class="btn btn-secondary">Pedir a medida</a>
      </div>
      <div class="hero-metrics reveal" data-delay="120">
        <article>
          <strong>+120</strong>
          <span>lamparas entregadas</span>
        </article>
        <article>
          <strong>4.9/5</strong>
          <span>valoracion de clientes</span>
        </article>
        <article>
          <strong>7 dias</strong>
          <span>tiempo de fabricacion medio</span>
        </article>
      </div>
    </div>
  </section>

  <main>
    <section class="section reveal" id="productos">
      <div class="section-head">
        <p class="section-label">Productos destacados</p>
        <h2>Elegi la lampara ideal para tu ambiente</h2>
      </div>

      <div class="product-grid">
        <article class="product-card reveal" data-delay="100">
          <div class="img-wrap">
            <img
              src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80"
              alt="Lampara Nordica de Mesa en madera"
              loading="lazy"
            />
          </div>
          <div class="card-content">
            <h3>Lampara Nordica de Mesa</h3>
            <p>Base de madera maciza y luz calida para escritorios, mesas de noche o rincones de lectura.</p>
            <ul class="spec-list">
              <li>Madera: Petiribi</li>
              <li>Luz: E27 calida regulable</li>
              <li>Ideal para: estudio y dormitorio</li>
            </ul>
            <p class="price">$89.900 ARS</p>
            <div class="card-actions">
              <a
                class="btn btn-card"
                href="https://wa.me/5491100000000?text=Hola%20Mokuton%20Light%2C%20quiero%20cotizar%20la%20Lampara%20Nordica%20de%20Mesa"
                target="_blank"
                rel="noopener noreferrer"
                >Cotizar por WhatsApp</a
              >
              <a
                class="text-link"
                href="https://www.instagram.com/mokutonlight"
                target="_blank"
                rel="noopener noreferrer"
                >Ver en Instagram</a
              >
            </div>
          </div>
        </article>

        <article class="product-card reveal" data-delay="180">
          <div class="img-wrap">
            <img
              src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80"
              alt="Lampara Colgante Rustica de madera"
              loading="lazy"
            />
          </div>
          <div class="card-content">
            <h3>Lampara Colgante Rustica</h3>
            <p>Textura natural con terminaciones artesanales para comedores, barras y livings modernos.</p>
            <ul class="spec-list">
              <li>Madera: Guayubira + hierro negro</li>
              <li>Luz: 3 focos calidos</li>
              <li>Ideal para: comedor y cocina</li>
            </ul>
            <p class="price">$124.500 ARS</p>
            <div class="card-actions">
              <a
                class="btn btn-card"
                href="https://wa.me/5491100000000?text=Hola%20Mokuton%20Light%2C%20quiero%20cotizar%20la%20Lampara%20Colgante%20Rustica"
                target="_blank"
                rel="noopener noreferrer"
                >Cotizar por WhatsApp</a
              >
              <a
                class="text-link"
                href="https://www.instagram.com/mokutonlight"
                target="_blank"
                rel="noopener noreferrer"
                >Ver en Instagram</a
              >
            </div>
          </div>
        </article>

        <article class="product-card reveal" data-delay="260">
          <div class="img-wrap">
            <img
              src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80"
              alt="Lampara Minimalista Geometrica de madera"
              loading="lazy"
            />
          </div>
          <div class="card-content">
            <h3>Lampara Minimalista Geometrica</h3>
            <p>Lineas limpias y figura contemporanea para destacar espacios de estilo moderno y natural.</p>
            <ul class="spec-list">
              <li>Madera: Paraiso natural</li>
              <li>Luz: LED calida integrada</li>
              <li>Ideal para: hall y living</li>
            </ul>
            <p class="price">$102.300 ARS</p>
            <div class="card-actions">
              <a
                class="btn btn-card"
                href="https://wa.me/5491100000000?text=Hola%20Mokuton%20Light%2C%20quiero%20cotizar%20la%20Lampara%20Minimalista%20Geometrica"
                target="_blank"
                rel="noopener noreferrer"
                >Cotizar por WhatsApp</a
              >
              <a
                class="text-link"
                href="https://www.instagram.com/mokutonlight"
                target="_blank"
                rel="noopener noreferrer"
                >Ver en Instagram</a
              >
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="section reveal" id="materiales">
      <div class="section-head">
        <p class="section-label">Materiales y proceso</p>
        <h2>Una lampara con historia en cada veta</h2>
      </div>
      <div class="materials-grid">
        <article class="material-card large-card">
          <div class="img-wrap">
            <img
              src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=1400&q=80"
              alt="Detalle de vetas de madera"
              loading="lazy"
            />
          </div>
          <div class="material-content">
            <h3>Maderas seleccionadas</h3>
            <p>
              Elegimos tablones con veta protagonista para que cada pieza sea unica, equilibrando resistencia,
              color y calidez visual.
            </p>
          </div>
        </article>
        <article class="material-card">
          <h3>Acabado natural</h3>
          <p>
            Aplicamos aceites y selladores de bajo brillo para proteger sin perder el tacto autentico de la
            madera.
          </p>
        </article>
        <article class="material-card">
          <h3>Diseno funcional</h3>
          <p>
            Cada modelo se diseña para iluminar bien y verse mejor: proporcion correcta, sombra agradable y
            montaje simple.
          </p>
        </article>
      </div>
    </section>

    <section class="section about reveal" id="nosotros">
      <p class="section-label">Sobre Nosotros</p>
      <p>
        Mokuton Light crea lamparas artesanales en madera, combinando diseno moderno con materiales
        naturales para transformar tus espacios.
      </p>
      <a href="https://wa.me/5491100000000?text=Hola%20Mokuton%20Light%2C%20quiero%20asesoramiento%20para%20una%20lampara%20a%20medida" class="text-link" target="_blank" rel="noopener noreferrer">Quiero una pieza personalizada</a>
    </section>

    <section class="section reveal" id="testimonios">
      <div class="section-head">
        <p class="section-label">Experiencias reales</p>
        <h2>Lo que dicen quienes ya viven con Mokuton</h2>
      </div>
      <div class="testimonial-grid">
        <article class="testimonial-card">
          <p>"La calidad supera lo que se ve en fotos. La textura de la madera y la luz calida cambiaron todo el living."</p>
          <span>- Camila, Palermo</span>
        </article>
        <article class="testimonial-card">
          <p>"Pedimos una colgante a medida para el comedor y quedo perfecta. Muy buena atencion en todo el proceso."</p>
          <span>- Martin, Rosario</span>
        </article>
      </div>
    </section>

    <section class="section contact reveal" id="contacto">
      <p class="section-label">Contacto</p>
      <h2>Contanos tu idea y la convertimos en una pieza de autor</h2>
      <div class="contact-actions">
        <a
          href="https://wa.me/5491100000000?text=Hola%20Mokuton%20Light%2C%20quiero%20cotizar%20una%20lampara"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-btn whatsapp"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20.52 3.48A11.88 11.88 0 0 0 12.06 0C5.5 0 .17 5.33.17 11.89c0 2.1.54 4.15 1.58 5.96L0 24l6.3-1.65a11.84 11.84 0 0 0 5.76 1.47h.01c6.56 0 11.89-5.33 11.9-11.89a11.84 11.84 0 0 0-3.45-8.45zm-8.46 18.3h-.01a9.84 9.84 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.38a9.84 9.84 0 0 1-1.5-5.26C2.2 6.43 6.62 2 12.06 2a9.84 9.84 0 0 1 9.86 9.89c0 5.45-4.43 9.89-9.86 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.23-.64.08-.3-.15-1.25-.46-2.38-1.48-.88-.78-1.48-1.74-1.66-2.03-.17-.3-.02-.45.13-.59.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.12 3.24 5.13 4.54.72.31 1.27.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.08-.12-.28-.2-.57-.35z"
            ></path>
          </svg>
          Cotizar por WhatsApp
        </a>

        <a
          href="https://www.instagram.com/mokutonlight"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-btn instagram"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zM17.7 6.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z"
            ></path>
          </svg>
          Ver proyectos en Instagram
        </a>
      </div>
    </section>
  </main>
`

// Animacion on-scroll para entradas progresivas y mas elegantes.
const revealElements = document.querySelectorAll('.reveal')
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Number(entry.target.dataset.delay || 0)
        setTimeout(() => entry.target.classList.add('is-visible'), delay)
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.18 }
)

revealElements.forEach((element) => observer.observe(element))

// El placeholder visual de imagen desaparece cuando cada imagen termina de cargar.
document.querySelectorAll('.img-wrap img').forEach((image) => {
  if (image.complete) {
    image.parentElement.classList.add('loaded')
    return
  }
  image.addEventListener('load', () => image.parentElement.classList.add('loaded'))
})
