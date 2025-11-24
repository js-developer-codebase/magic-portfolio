import React from "react";
import ItemLayout from "./ItemLayout";
import Link from "next/link";

const AboutDetails = () => {
  return (
    <section className="py-20 w-full">
      <div className="grid grid-cols-12 gap-4 xs:gap-6  md:gap-8 w-full">
        <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start"
          }
        >
          <h2 className="  text-xl md:text-2xl text-left w-full capitalize">
            Architect of Enchantment
          </h2>
          <p className="font-light  text-xs sm:text-sm md:text-base   ">
            My journey as a Full Stack Alchemist is an exploration of the web&apos;s deepest mysteries. I command an arsenal of tools, with the power of JavaScript flowing through every line of code. From crafting enchanting Front-End user experiences (React/Next.js) to architecting robust Back-End solutions and optimizing the sacred art of the Jamstack, I ensure speed, security, and dynamic performance. I don&apos;t just build websites; I cast sophisticated digital spells, transforming complex requirements into captivating, seamless realities. Let&apos;s conjure the next generation of web experience together.
          </p>
        </ItemLayout>

        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            25+ <sub className="font-semibold text-base">clients</sub>
          </p>
        </ItemLayout>

        <ItemLayout
          className={"col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            4+{" "}
            <sub className="font-semibold text-base">years of experience</sub>
          </p>
        </ItemLayout>


        <ItemLayout className={"col-span-full"}>
          <img
            className="w-full h-auto"
            src={`https://skillicons.dev/icons?i=html,css,js,typescript,bootstrap,tailwind,sass,react,redux,svelte,nextjs,vite,threejs,nodejs,npm,expressjs,nestjs,tensorflow,mongodb,mysql,dotnet,git,github,cloudflare,docker,aws,vercel,netlify`}
            alt="Sabuj's skills"
            loading="lazy"
          />
        </ItemLayout>
      </div>
    </section>
  );
};

export default AboutDetails;
