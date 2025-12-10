//Imports
import Image from "next/image"

//Components
import Button from "../ui/button/button"
export default function Hero() {
    return (
        <section className="griding-row ">
            <article className="text-2xl bg-amber-600 ">
                <h1>Hero Page</h1>
                <Button type="button" value="Empezar a Leer" />
            </article>

            <article>
                <Image
                    src="/heroImage.jpg"
                    alt="Hero Image"
                    width={500}
                    height={100}
                />
            </article>
        </section>

    )
}