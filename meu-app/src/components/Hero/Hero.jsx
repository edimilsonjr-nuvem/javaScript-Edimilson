import './Hero.css'

import heroImg from '../../assets/hero-illustration.svg'

function Hero() {
  return (
    <section class="hero">
            <div class="hero-texto">
                <h1>Construa Interfaces. Aprenda na Prática.</h1>
                <p>Explore Conceitos modernos de HTML, CSS e JavaScript
                    com exemplos visuais e interativos.
                </p>
                <a href="https://wa.me/5524998252584" class="btn-cta">Começar Agora</a>
            </div>
            <div class="hero-imagem">
                <img src={heroImg} alt="Imagem" />
            </div>
        </section>
  )
}

export default Hero