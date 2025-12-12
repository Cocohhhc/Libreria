import CtaButton from "@/components/ui/button/ctabutton/ctaButton";

export default function Hero({ HeroInformation }) {
    return (
        <section className="hero">
            <div className="hero-image-container">
                <img src={HeroInformation.image} alt={HeroInformation.title} />
                <div className="gradient-overlay"></div>
            </div>
            <div className="hero-content">
                <h1>{HeroInformation.title}</h1>
                <p>{HeroInformation.description}</p>
                <CtaButton />
            </div>
        </section>
    );
};


