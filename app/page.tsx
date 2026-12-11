import Image from "next/image";
import Header from "@/components/header";
import Navbar from "@/components/navbar";
import Link from "next/link";

const projects = [
  {
    title: "SARGA.CO",
    subtitle: "Brand Identity & Event Design",
    image: "/images/IHR Paku Alam.png",
    link: "/branding-campaigns",
  },
  {
    title: "Web & App Design",
    subtitle: "User Interface & Experience Design",
    image: "/images/IHR KEJURNAS I_landscape.jpg",
    link: "/web-app-design",
  },
  {
    title: "Games & Interactive Media",
    subtitle: "Interactive Experiences & Visual Development",
    image: "/images/IHR KEJURNAS I_landscape.jpg",
    link: "/games-interactive",
  },
];

export default function Home() {
  return (
    <div
      className="
        min-h-screen
        items-center
        justify-center
        bg-[#7BA1BC]
        bg-linear-to-b
        from-[#7BA1BC]
        via-[#6C9ABA]
        to-[#7BA1BC]
        font-minion
        text-[#233551]
        w-screen
        overflow-x-hidden
      "
    >
      <div
        className="
          w-full
          md:w-200
          lg:w-250
          xl:w-350
          2xl:w-390
          justify-center
          items-center
          mx-auto
        "
      >
        <Header />
        <Navbar />

        <div>
          <div className="bg-[#d1dde4] p-10 pb-30">

            {/* Section Title */}
            <div className="flex items-center xl:pb-5 gap-4">
              <p className="text-[#D8961A] italic">
                featured works
              </p>

              <div className="h-[1px] w-20 bg-[#D8961A]" />
            </div>


            {/* Project Cards */}
            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-3
                gap-6
                w-full
                max-w-5xl
                lg:max-w-6xl
                xl:max-w-7xl
                2xl:max-w-[1600px]
                mx-auto
              "
            >
              {projects.map((project) => (
                <Link
                  key={project.title}
                  href={project.link}
                  className="group block w-full"
                >
                  <div
                    className="
                      overflow-hidden
                     
                    "
                  >

                    {/* Image */}
                    <article
  className="
    bg-[#CBD4D6]
    relative
    w-full
    h-48
    md:h-45
    lg:h-50
    xl:h-55
    2xl:h-60
    overflow-hidden
    cursor-pointer
  "
>
  <Image
    src={project.image}
    alt={project.title}
    fill
    className="
      object-cover
      transition-transform
      duration-500
      group-hover:scale-105
    "
  />

  {/* Navy Gradient */}
  <div
    className="
    absolute
    inset-0
    bg-[radial-gradient(circle,transparent_35%)]
    opacity-50
    transition-all
    duration-700
    ease-out
    group-hover:opacity-90
    group-hover:scale-110
    "
  />

  {/* Gold Glow */}
  {/* <div
    className="
      absolute
      -top-20
      -right-20
      w-40
      h-40
      rounded-full
      bg-[#D8961A]
      opacity-20
      blur-2xl
      transition-all
      duration-700
      ease-out
      group-hover:opacity-70
      group-hover:scale-150
      group-hover:-top-10
      group-hover:-right-10
    "
  /> */}
</article>


                    {/* Title + Description */}
                    <div className="p-3">

                      <p
                        className="
                          text-base
                          md:text-sm
                          lg:text-base
                          xl:text-lg
                          text-[#233551]
                        "
                      >
                        {project.title}
                      </p>

                      <p
                        className="
                          text-xs
                          md:text-xs
                          lg:text-sm
                          text-[#6B7280]
                          leading-relaxed
                        "
                      >
                        {project.subtitle}
                      </p>

                    </div>

                  </div>
                </Link>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}