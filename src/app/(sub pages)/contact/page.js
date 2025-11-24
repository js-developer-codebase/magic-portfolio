import Image from "next/image";
import bg from "../../../../public/background/home_bg.png";
import Form from "@/components/contact/Form";

export const metadata = {
  title: "Contact",
};

export default function Contact() {
  return (
    <>
      <Image
        src={bg}
        alt="Next.js Portfolio website's contact page background image"
        priority
        sizes="100vw"
        className="-z-50 fixed top-0 left-0 w-full h-full object-cover object-center opacity-50"
      />

      <article className="relative w-full flex flex-col items-center justify-center py-8 sm:py-0 space-y-8">
        <div className="flex flex-col items-center justify-center space-y-6 w-full sm:w-3/4">
          <h1 className="text-accent font-semibold text-center text-4xl capitalize">
            Summon The Developer
          </h1>
          <p className="text-center font-light text-sm xs:text-base">
            Step into the Client-Side Domain, where we weave your data payload into the cosmic fabric of our application state. Whether you seek to establish real-time socket connections (conjure collaborations), debug complex API endpoints (unlock mysteries), or simply persist your serialized missives (treasured scrolls), your messages are integral artifacts within this realm. Use the Front-End Input Schema (the form) below to transmit your request objects through the asynchronous ethereal network, and await the low-latency whisper of a successful 200 response in return.
          </p>
        </div>
        <Form />
      </article>
    </>
  );
}
