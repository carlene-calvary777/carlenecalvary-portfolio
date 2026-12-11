export default function Header() {
  return (
    <header>
      <div className="flex justify-center h-1/2 flex-col mx-auto">
        <div
          className="
            bg-[#CDDEE7]
            p-24
            xl:p-40
            2xl:p-50
            mt-10
            shadow-[0px_-10px_10px_-5px_rgba(0,0,0,0.2),_-10px_0_10px_-5px_rgba(0,0,0,0.2),_10px_0_10px_-5px_rgba(0,0,0,0.2)]
            rounded-t-2xl
          "
        >
          <div>

            {/* Small Intro */}
            <p
              className="
                mb-3
                text-sm
                sm:text-base
                md:text-lg
                lg:text-xl
                xl:text-2xl
                italic
                text-[#D8961A]
              "
            >
              hello, i&apos;m..
            </p>

            {/* Main Title */}
            <h1
              className="
                mb-2
                lg:mb-4
                text-2xl
                sm:text-3xl
                md:text-4xl
                lg:text-5xl
                xl:text-6xl
              "
            >
              Carlene <br />
              Calvary
              <span className="text-[#D8961A]">.</span>
            </h1>

            {/* Description */}
            <p
              className="
                max-w-xl
                text-xs
                sm:text-sm
                md:text-base
                lg:text-lg
                text-[#233551]
                pb-10
              "
            >
              Designing thoughtful visual experiences through branding,
              digital products, and play.
            </p>

            {/* View My Work */}
            <p
              className="
                max-w-xl
                text-xs
                sm:text-sm
                md:text-base
                lg:text-lg
                text-[#233551]
                underline
                decoration-[#D8961A]
                decoration-1
                underline-offset-2
                md:decoration-2
                md:underline-offset-6
              "
            >
              View my work
            </p>

          </div>
        </div>
      </div>
    </header>
  );
}